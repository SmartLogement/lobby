-- SmartLogement update 5: repair requests, entry notices, maintenance jobs,
-- urgent alerts and the building info page. Safe to run more than once.

create or replace function try_uuid(x text) returns uuid language plpgsql immutable set search_path = '' as $$
begin return x::uuid; exception when others then return null; end $$;

-- Keeps "who changed it, and when" honest on every change.
create or replace function stamp_update() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); new.updated_by := auth.uid(); return new; end $$;

-- 1. Repair requests ------------------------------------------------------
create table if not exists repairs (
  id uuid primary key default gen_random_uuid(),
  building_id uuid not null references buildings(id) on delete cascade,
  unit text not null check (unit = upper(trim(unit)) and char_length(unit) between 1 and 12),
  title text not null check (char_length(title) between 1 and 120),
  details text check (char_length(details) <= 2000),
  photo_path text check (char_length(photo_path) <= 300),
  status text not null default 'new' check (status in ('new','received','scheduled','fixed','cancelled')),
  scheduled_for text check (char_length(scheduled_for) <= 120),
  staff_note text check (char_length(staff_note) <= 1000),
  assigned_to uuid references auth.users(id) on delete set null,
  reported_by uuid default auth.uid() references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_by uuid default auth.uid() references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);
create index if not exists repairs_lookup on repairs (building_id, status, created_at desc);
alter table repairs enable row level security;
drop trigger if exists repairs_stamp on repairs;
create trigger repairs_stamp before update on repairs for each row execute function stamp_update();

drop policy if exists "staff and the unit see repairs" on repairs;
create policy "staff and the unit see repairs" on repairs for select
  using (my_role(building_id) in ('staff','mgmt') or unit = my_unit(building_id));
drop policy if exists "members report repairs" on repairs;
create policy "members report repairs" on repairs for insert
  with check (my_role(building_id) is not null and reported_by = auth.uid() and status = 'new'
              and coalesce(updated_by, auth.uid()) = auth.uid()
              and (my_role(building_id) in ('staff','mgmt')
                   or (unit = my_unit(building_id) and assigned_to is null
                       and staff_note is null and scheduled_for is null)));
drop policy if exists "staff update repairs" on repairs;
create policy "staff update repairs" on repairs for update
  using (my_role(building_id) in ('staff','mgmt'));
drop policy if exists "management deletes repairs" on repairs;
create policy "management deletes repairs" on repairs for delete
  using (my_role(building_id) = 'mgmt');

-- Repair photos: private, kept as <building>/<unit>/<file>.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('repair-photos', 'repair-photos', false, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
drop policy if exists "repair photos: add" on storage.objects;
create policy "repair photos: add" on storage.objects for insert to authenticated
  with check (bucket_id = 'repair-photos'
    and my_role(try_uuid((storage.foldername(name))[1])) is not null
    and (my_role(try_uuid((storage.foldername(name))[1])) in ('staff','mgmt')
         or (storage.foldername(name))[2] = my_unit(try_uuid((storage.foldername(name))[1]))));
drop policy if exists "repair photos: see" on storage.objects;
create policy "repair photos: see" on storage.objects for select to authenticated
  using (bucket_id = 'repair-photos'
    and (my_role(try_uuid((storage.foldername(name))[1])) in ('staff','mgmt')
         or (storage.foldername(name))[2] = my_unit(try_uuid((storage.foldername(name))[1]))));
drop policy if exists "repair photos: remove" on storage.objects;
create policy "repair photos: remove" on storage.objects for delete to authenticated
  using (bucket_id = 'repair-photos' and my_role(try_uuid((storage.foldername(name))[1])) = 'mgmt');

-- 2. Entry notices ("a technician comes Tuesday 10 to 12") ---------------
create table if not exists entry_notices (
  id uuid primary key default gen_random_uuid(),
  building_id uuid not null references buildings(id) on delete cascade,
  unit text not null check (unit = upper(trim(unit)) and char_length(unit) between 1 and 12),
  starts_at timestamptz not null,
  ends_at timestamptz,
  reason text not null check (char_length(reason) between 1 and 300),
  sent_by uuid default auth.uid() references auth.users(id) on delete set null,
  sent_at timestamptz not null default now(),
  answer text check (answer in ('ok','other_time')),
  answer_note text check (char_length(answer_note) <= 500),
  answered_by uuid references auth.users(id) on delete set null,
  answered_at timestamptz,
  check (ends_at is null or ends_at >= starts_at)
);
create index if not exists entry_lookup on entry_notices (building_id, unit, starts_at desc);
alter table entry_notices enable row level security;
drop policy if exists "staff and the unit see entry notices" on entry_notices;
create policy "staff and the unit see entry notices" on entry_notices for select
  using (my_role(building_id) in ('staff','mgmt') or unit = my_unit(building_id));
drop policy if exists "staff send entry notices" on entry_notices;
create policy "staff send entry notices" on entry_notices for insert
  with check (my_role(building_id) in ('staff','mgmt') and sent_by = auth.uid() and answer is null);
drop policy if exists "management or sender removes entry notices" on entry_notices;
create policy "management or sender removes entry notices" on entry_notices for delete
  using (my_role(building_id) = 'mgmt' or (my_role(building_id) = 'staff' and sent_by = auth.uid()));

-- The unit answers: OK, or ask for another time.
create or replace function answer_entry(notice uuid, ans text, note text) returns void
language plpgsql security definer set search_path = public as $$
declare n entry_notices;
begin
  select * into n from entry_notices where id = notice;
  if n.id is null then raise exception 'not found'; end if;
  if my_unit(n.building_id) is distinct from n.unit then raise exception 'not your unit'; end if;
  if ans not in ('ok','other_time') then raise exception 'bad answer'; end if;
  update entry_notices set answer = ans, answer_note = nullif(left(trim(coalesce(note,'')), 500), ''),
    answered_by = auth.uid(), answered_at = now() where id = notice;
end $$;

-- 3. Maintenance jobs (smoke detectors, filters, snow removal) -----------
create table if not exists jobs (
  id uuid primary key default gen_random_uuid(),
  building_id uuid not null references buildings(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  details text check (char_length(details) <= 1000),
  repeat_every int check (repeat_every between 1 and 365),
  repeat_unit text check (repeat_unit in ('day','week','month','year')),
  next_due date not null,
  for_role text not null default 'both' check (for_role in ('staff','mgmt','both')),
  done boolean not null default false,
  last_done_at timestamptz,
  last_done_by uuid references auth.users(id) on delete set null,
  reminded_on date,
  created_by uuid default auth.uid() references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  check ((repeat_every is null) = (repeat_unit is null))
);
create index if not exists jobs_due on jobs (building_id, done, next_due);
alter table jobs enable row level security;
drop policy if exists "staff see jobs" on jobs;
create policy "staff see jobs" on jobs for select using (my_role(building_id) in ('staff','mgmt'));
drop policy if exists "staff add jobs" on jobs;
create policy "staff add jobs" on jobs for insert
  with check (my_role(building_id) in ('staff','mgmt') and created_by = auth.uid());
drop policy if exists "staff edit jobs" on jobs;
create policy "staff edit jobs" on jobs for update using (my_role(building_id) in ('staff','mgmt'));
drop policy if exists "management removes jobs" on jobs;
create policy "management removes jobs" on jobs for delete using (my_role(building_id) = 'mgmt');

-- Mark a job done: a repeating job moves to its next date, a one-time job is finished.
create or replace function job_done(job uuid) returns void
language plpgsql security definer set search_path = public as $$
declare j jobs; d date; today date := (now() at time zone 'America/Toronto')::date; step interval;
begin
  select * into j from jobs where id = job;
  if j.id is null then raise exception 'not found'; end if;
  if coalesce(my_role(j.building_id), '') not in ('staff','mgmt') then raise exception 'not allowed'; end if;
  if j.repeat_every is null then
    update jobs set done = true, last_done_at = now(), last_done_by = auth.uid() where id = job;
    return;
  end if;
  step := (j.repeat_every || ' ' || j.repeat_unit)::interval;
  d := j.next_due;
  loop d := (d + step)::date; exit when d > today; end loop;
  update jobs set next_due = d, last_done_at = now(), last_done_by = auth.uid(), reminded_on = null where id = job;
end $$;

-- 4. Urgent alerts: a notice only management or the concierge can mark urgent.
alter table notices add column if not exists urgent boolean not null default false;
drop policy if exists "members post, only management pins" on notices;
create policy "members post, only management pins" on notices for insert
  with check (my_role(building_id) is not null and posted_by = auth.uid()
              and (not pinned or my_role(building_id) = 'mgmt')
              and (not urgent or my_role(building_id) in ('staff','mgmt')));
-- Editing a notice can't turn it urgent either, unless you're management or the concierge.
drop policy if exists "author or management edits" on notices;
create policy "author or management edits" on notices for update
  using (posted_by = auth.uid() or my_role(building_id) = 'mgmt')
  with check ((not pinned or my_role(building_id) = 'mgmt')
              and (not urgent or my_role(building_id) in ('staff','mgmt')));

-- 5. Building info page, in English and French -------------------------
create table if not exists building_info (
  building_id uuid primary key references buildings(id) on delete cascade,
  body_en text not null default '' check (char_length(body_en) <= 8000),
  body_fr text not null default '' check (char_length(body_fr) <= 8000),
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);
alter table building_info enable row level security;
drop policy if exists "members read building info" on building_info;
create policy "members read building info" on building_info for select using (my_role(building_id) is not null);
drop policy if exists "management writes building info" on building_info;
create policy "management writes building info" on building_info for insert with check (my_role(building_id) = 'mgmt');
drop policy if exists "management edits building info" on building_info;
create policy "management edits building info" on building_info for update using (my_role(building_id) = 'mgmt');

-- A starting page with blanks for management to fill in.
insert into building_info (building_id, body_en, body_fr)
select id,
$en$# In an emergency
Fire, police, ambulance: 911
Health advice (Info-Santé): 811

# When the fire alarm rings
Follow the building's fire procedure. Use the stairs, not the elevator. Go back in only when the fire department or building staff say it's safe. A message in this app never replaces the alarm.

# Concierge
Phone: [add the number]
Hours: [add the hours]

# Management
Phone: [add the number]
Email: [add the email]

# Garbage and recycling
Garbage: [add the day]
Recycling: [add the day]

# Building rules
[Add the main rules here.]$en$,
$fr$# En cas d'urgence
Incendie, police, ambulance : 911
Info-Santé : 811

# Quand l'alarme incendie sonne
Suivez la procédure incendie de l'immeuble. Prenez l'escalier, pas l'ascenseur. Revenez seulement quand les pompiers ou le personnel de l'immeuble disent que c'est sécuritaire. Un message dans cette application ne remplace jamais l'alarme.

# Concierge
Téléphone : [ajoutez le numéro]
Heures : [ajoutez les heures]

# Gestion
Téléphone : [ajoutez le numéro]
Courriel : [ajoutez le courriel]

# Ordures et recyclage
Ordures : [ajoutez le jour]
Recyclage : [ajoutez le jour]

# Règlements de l'immeuble
[Ajoutez les principaux règlements ici.]$fr$
from buildings
on conflict (building_id) do nothing;

-- Access -----------------------------------------------------------------
revoke all on repairs, entry_notices, jobs, building_info from anon;
grant select, insert, update, delete on repairs, entry_notices, jobs, building_info to authenticated;
revoke execute on function answer_entry(uuid, text, text), job_done(uuid) from public, anon;
grant execute on function answer_entry(uuid, text, text), job_done(uuid) to authenticated;

do $$ begin
  alter publication supabase_realtime add table repairs;
exception when duplicate_object then null; end $$;
do $$ begin
  alter publication supabase_realtime add table entry_notices;
exception when duplicate_object then null; end $$;
do $$ begin
  alter publication supabase_realtime add table jobs;
exception when duplicate_object then null; end $$;
do $$ begin
  alter publication supabase_realtime add table building_info;
exception when duplicate_object then null; end $$;

-- Daily job reminders at 8 AM Montreal time (13:00 UTC in winter).
-- If your project can't turn these on, everything else still works.
do $$ begin
  create extension if not exists pg_net with schema extensions;
  create extension if not exists pg_cron;
  perform cron.schedule('sl-daily-reminders', '0 13 * * *',
    $c$select net.http_post(
         url := 'https://irccnqwkgwtfwennnnjl.supabase.co/functions/v1/notify',
         headers := '{"Content-Type":"application/json","apikey":"sb_publishable_XPLj9qACGrcV9Pj4nzkOmg_4ry3KBex"}'::jsonb,
         body := '{"kind":"due"}'::jsonb)$c$);
exception when others then raise notice 'Daily reminders were not scheduled: %', sqlerrm;
end $$;

-- Only the database's own scheduler makes web calls; app users never do.
do $$ begin
  revoke execute on all functions in schema net from anon, authenticated, public;
  revoke usage on schema net from anon, authenticated;
  revoke all on all tables in schema cron from anon, authenticated;
exception when others then null; end $$;
