-- Lobby building app: database for the real version (Supabase, free plan).
-- Paste this whole file into Supabase's SQL editor once, in a new project.
-- Covers phase 1: building members, packages and the noticeboard.
-- Row level security makes sure people only see their own building.

create extension if not exists pgcrypto;

create table buildings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  join_code text not null unique,          -- tenants type this once to join
  created_at timestamptz not null default now()
);

create table members (
  user_id uuid not null references auth.users(id) on delete cascade,
  building_id uuid not null references buildings(id) on delete cascade,
  unit text not null,
  display_name text,
  role text not null default 'tenant' check (role in ('tenant','staff','mgmt')),
  approved boolean not null default false,  -- management approves each new member
  joined_at timestamptz not null default now(),
  primary key (user_id, building_id)
);

create table packages (
  id uuid primary key default gen_random_uuid(),
  building_id uuid not null references buildings(id) on delete cascade,
  unit text not null,
  name_on_label text,
  carrier text not null default 'other',
  size text not null default 'medium' check (size in ('small','medium','large')),
  spot text not null default 'shelf' check (spot in ('shelf','mailroom','desk','door')),
  note text,
  logged_by uuid references auth.users(id) on delete set null,
  logged_at timestamptz not null default now(),
  picked_up_at timestamptz,
  picked_up_by uuid references auth.users(id) on delete set null
);
create index packages_waiting on packages (building_id, unit) where picked_up_at is null;

create table notices (
  id uuid primary key default gen_random_uuid(),
  building_id uuid not null references buildings(id) on delete cascade,
  title text not null check (char_length(title) <= 80),
  body text check (char_length(body) <= 800),
  category text not null default 'general' check (category in ('work','lost','event','general')),
  pinned boolean not null default false,
  starts_on date,
  ends_on date,
  posted_by uuid references auth.users(id) on delete set null,
  posted_at timestamptz not null default now(),
  check (ends_on is null or starts_on is null or ends_on >= starts_on)
);

-- One row per phone that agreed to notifications.
create table push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);

-- Helpers used by the rules below.
create or replace function my_role(b uuid) returns text
language sql stable security definer set search_path = public as $$
  select role from members where user_id = auth.uid() and building_id = b and approved
$$;

create or replace function my_unit(b uuid) returns text
language sql stable security definer set search_path = public as $$
  select unit from members where user_id = auth.uid() and building_id = b and approved
$$;

-- Joining: a signed-in person who knows the building's code asks to join.
-- The first person to join becomes its manager, already approved.
create or replace function join_building(code text, unit_no text, name text)
returns uuid language plpgsql security definer set search_path = public as $$
declare b uuid; is_first boolean;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select id into b from buildings where join_code = upper(trim(code));
  if b is null then raise exception 'unknown code'; end if;
  select not exists (select 1 from members where building_id = b and approved) into is_first;
  insert into members (user_id, building_id, unit, display_name, role, approved)
  values (auth.uid(), b, upper(trim(unit_no)), nullif(trim(name), ''),
          case when is_first then 'mgmt' else 'tenant' end, is_first)
  on conflict (user_id, building_id) do update
    set unit = excluded.unit, display_name = excluded.display_name;
  return b;
end $$;

alter table buildings enable row level security;
alter table members enable row level security;
alter table packages enable row level security;
alter table notices enable row level security;
alter table push_subscriptions enable row level security;

create policy "members see their building" on buildings for select
  using (my_role(id) is not null);

create policy "see yourself and your neighbours" on members for select
  using (user_id = auth.uid() or my_role(building_id) is not null);
create policy "management approves and edits members" on members for update
  using (my_role(building_id) = 'mgmt');
create policy "management removes members" on members for delete
  using (my_role(building_id) = 'mgmt' or user_id = auth.uid());

create policy "members see packages" on packages for select
  using (my_role(building_id) is not null);
create policy "any member logs a package" on packages for insert
  with check (my_role(building_id) is not null and logged_by = auth.uid());
create policy "your unit or staff marks picked up" on packages for update
  using (my_role(building_id) in ('staff','mgmt') or unit = my_unit(building_id));
create policy "staff deletes mistakes" on packages for delete
  using (my_role(building_id) in ('staff','mgmt') or logged_by = auth.uid());

create policy "members read notices" on notices for select
  using (my_role(building_id) is not null);
create policy "members post, only management pins" on notices for insert
  with check (my_role(building_id) is not null and posted_by = auth.uid()
              and (not pinned or my_role(building_id) = 'mgmt'));
create policy "author or management edits" on notices for update
  using (posted_by = auth.uid() or my_role(building_id) = 'mgmt')
  with check (not pinned or my_role(building_id) = 'mgmt');
create policy "author or management removes" on notices for delete
  using (posted_by = auth.uid() or my_role(building_id) = 'mgmt');

create policy "your own notification settings" on push_subscriptions for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Access for signed-in people only, whatever the project's "auto-grant" setting is.
-- Row level security above still decides which rows each person sees.
revoke all on buildings, members, packages, notices, push_subscriptions from anon;
grant select on buildings to authenticated;
grant select, update, delete on members to authenticated;
grant select, insert, update, delete on packages, notices, push_subscriptions to authenticated;
revoke execute on function join_building(text, text, text), my_role(uuid), my_unit(uuid) from public, anon;
grant execute on function join_building(text, text, text), my_role(uuid), my_unit(uuid) to authenticated;

-- Live updates in the app.
alter publication supabase_realtime add table packages, notices;

-- Added in update 3.

-- Messages from management or the concierge to one unit.
create table if not exists unit_messages (
  id uuid primary key default gen_random_uuid(),
  building_id uuid not null references buildings(id) on delete cascade,
  unit text not null check (unit = upper(trim(unit)) and char_length(unit) between 1 and 6),
  title text not null check (char_length(title) between 1 and 120),
  body text check (char_length(body) <= 2000),
  sent_by uuid default auth.uid() references auth.users(id) on delete set null,
  sent_at timestamptz not null default now()
);
create index if not exists unit_messages_lookup on unit_messages (building_id, unit, sent_at desc);
alter table unit_messages enable row level security;

drop policy if exists "the unit and staff read messages" on unit_messages;
create policy "the unit and staff read messages" on unit_messages for select
  using (my_role(building_id) in ('mgmt','staff') or unit = my_unit(building_id));
drop policy if exists "management and concierge send messages" on unit_messages;
create policy "management and concierge send messages" on unit_messages for insert
  with check (my_role(building_id) in ('mgmt','staff') and sent_by = auth.uid());
drop policy if exists "management or the sender removes messages" on unit_messages;
create policy "management or the sender removes messages" on unit_messages for delete
  using (my_role(building_id) = 'mgmt' or (sent_by = auth.uid() and my_role(building_id) = 'staff'));

revoke all on unit_messages from anon;
grant select, insert, delete on unit_messages to authenticated;

-- Saving a phone for notifications. A phone that someone else used before moves to you.
create or replace function save_push(ep text, key_p256dh text, key_auth text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if ep !~ '^https://' or char_length(ep) > 1000 then raise exception 'bad endpoint'; end if;
  delete from push_subscriptions where endpoint = ep;
  insert into push_subscriptions (user_id, endpoint, p256dh, auth)
  values (auth.uid(), ep, key_p256dh, key_auth);
end $$;
revoke execute on function save_push(text, text, text) from public, anon;
grant execute on function save_push(text, text, text) to authenticated;

-- Live updates in the app.
do $$ begin
  alter publication supabase_realtime add table unit_messages;
exception when duplicate_object then null; end $$;

-- ===== Update 4 =====
-- SmartLogement update 4: phone codes, to move your account to the home screen app or another phone.
-- No email needed. A code works once, for 15 minutes.
-- Also lets a package be left with the neighbour who logged it.
alter table packages drop constraint if exists packages_spot_check;
alter table packages add constraint packages_spot_check check (spot in ('shelf','mailroom','desk','door','neighbour'));
create table if not exists phone_codes (
  code text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table phone_codes enable row level security;
revoke all on phone_codes from anon, authenticated;

create or replace function make_phone_code() returns text
language plpgsql security definer set search_path = public as $$
declare c text;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if not exists (select 1 from members where user_id = auth.uid()) then
    raise exception 'not a member';
  end if;
  delete from phone_codes where user_id = auth.uid() or created_at < now() - interval '15 minutes';
  c := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
  insert into phone_codes (code, user_id) values (c, auth.uid());
  return c;
end $$;

create or replace function claim_phone_code(phone_code text) returns void
language plpgsql security definer set search_path = public as $$
declare src uuid; was_anon boolean; c text := upper(regexp_replace(coalesce(phone_code, ''), '[^0-9A-Za-z]', '', 'g'));
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select user_id into src from phone_codes where code = c and created_at > now() - interval '15 minutes';
  if src is null then raise exception 'bad code'; end if;
  delete from phone_codes where code = c;
  if src = auth.uid() then return; end if;
  insert into members (user_id, building_id, unit, display_name, role, approved, joined_at)
    select auth.uid(), building_id, unit, display_name, role, approved, joined_at from members where user_id = src
  on conflict (user_id, building_id) do update
    set unit = excluded.unit, display_name = excluded.display_name, role = excluded.role, approved = excluded.approved;
  -- An account that only lived in one browser moves; an email or Google account keeps its place too.
  select coalesce(is_anonymous, false) into was_anon from auth.users where id = src;
  if was_anon then
    delete from members where user_id = src;
    delete from push_subscriptions where user_id = src;
  end if;
end $$;

revoke execute on function make_phone_code(), claim_phone_code(text) from public, anon;
grant execute on function make_phone_code(), claim_phone_code(text) to authenticated;

-- ===== Update 5 (repairs, entry notices, jobs, urgent alerts, building info) =====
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
         url := 'https://upfqencpfdcxfjjhemmd.supabase.co/functions/v1/notify',
         headers := '{"Content-Type":"application/json","apikey":"sb_publishable_yKJk2WmRvcvy0PEubEckrg_vF_GV3eQ"}'::jsonb,
         body := '{"kind":"due"}'::jsonb)$c$);
exception when others then raise notice 'Daily reminders were not scheduled: %', sqlerrm;
end $$;

-- Only the database's own scheduler makes web calls; app users never do.
do $$ begin
  revoke execute on all functions in schema net from anon, authenticated, public;
  revoke usage on schema net from anon, authenticated;
  revoke all on all tables in schema cron from anon, authenticated;
exception when others then null; end $$;

-- Notification keys, made once by the notify function itself. Only that function can read them.
create table if not exists push_keys (
  id int primary key check (id = 1),
  pub text not null,
  priv_jwk text not null,
  created_at timestamptz not null default now()
);
alter table push_keys enable row level security;
revoke all on push_keys from anon, authenticated;

-- ===== Update 6 (laundry room reports, courier QR code) =====
-- SmartLogement: laundry room reports. Safe to run more than once.
-- A laundry report is a repair request with a place: washer1, washer2, dryer1, dryer2 or laundry (the room).
alter table public.repairs add column if not exists place text not null default 'unit';
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'repairs_place_check') then
    alter table public.repairs add constraint repairs_place_check
      check (place in ('unit','washer1','washer2','dryer1','dryer2','laundry'));
  end if;
end $$;
create index if not exists repairs_place on public.repairs (building_id, place) where place <> 'unit';

-- Everyone in the building can see which machines are reported out of order.
-- It shares only the machine, the problem, its status and when: never the unit or who reported it.
create or replace function public.laundry_status(b uuid)
returns table (id uuid, place text, title text, status text, created_at timestamptz, updated_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select r.id, r.place, r.title, r.status, r.created_at, r.updated_at
  from public.repairs r
  where r.building_id = b and r.place <> 'unit'
    and r.status in ('new','received','scheduled')
    and public.my_role(b) is not null
  order by r.created_at desc
  limit 50
$$;
revoke execute on function public.laundry_status(uuid) from public, anon;
grant execute on function public.laundry_status(uuid) to authenticated;


-- SmartLogement: courier QR code. A delivery person scans the lobby poster, enters the unit and a photo,
-- and the notify function logs the package and alerts that unit. Couriers never get table access:
-- only the notify function (with the server key) writes, after its checks and limits.
alter table public.packages add column if not exists photo_path text;
alter table public.packages add column if not exists source text not null default 'app';
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'packages_source_check') then
    alter table public.packages add constraint packages_source_check check (source in ('app','courier'));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'packages_photo_check') then
    alter table public.packages add constraint packages_photo_check check (char_length(photo_path) <= 300);
  end if;
end $$;

alter table public.buildings add column if not exists courier_code text unique;
update public.buildings set courier_code = 'YDYFSP' where join_code = 'BRTHNK' and courier_code is null;

-- Each courier send is counted here, so one phone can't flood a unit. Private: no one reads it but the function.
create table if not exists public.courier_hits (
  id bigint generated always as identity primary key,
  building_id uuid not null references public.buildings(id) on delete cascade,
  unit text not null,
  ip_hash text not null,
  at timestamptz not null default now()
);
create index if not exists courier_hits_recent on public.courier_hits (building_id, at desc);
alter table public.courier_hits enable row level security;
revoke all on public.courier_hits from anon, authenticated;

notify pgrst, 'reload schema';
select 'Laundry and courier alerts are on' as result;

-- ===== Update 8 (concierge acknowledges repair reports) =====
-- SmartLogement update 8: the concierge acknowledges each repair or laundry report,
-- so the person who reported it can see it was seen, and when, and by whom.
-- Pressing Acknowledge (or moving the report past "New" in any way) stamps it once.
-- Nobody can fake or erase the stamp from the app. Safe to run more than once.

alter table public.repairs add column if not exists acknowledged_at timestamptz;
alter table public.repairs add column if not exists acknowledged_by uuid references auth.users(id) on delete set null;
-- Filled in by update 9 (escalation to management); protected here already.
alter table public.repairs add column if not exists escalated_at timestamptz;

create or replace function public.repair_ack() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  -- The database's own scheduler and the notify function (no signed-in person) may set these freely.
  if auth.uid() is null then return new; end if;
  if tg_op = 'INSERT' then
    new.escalated_at := null;
    -- A report the concierge or management writes themselves is already seen.
    if public.my_role(new.building_id) in ('staff','mgmt') then
      new.acknowledged_at := now(); new.acknowledged_by := auth.uid();
    else
      new.acknowledged_at := null; new.acknowledged_by := null;
    end if;
  else
    new.acknowledged_at := old.acknowledged_at;
    new.acknowledged_by := old.acknowledged_by;
    new.escalated_at := old.escalated_at;
    if old.acknowledged_at is null and new.status <> 'new' then
      new.acknowledged_at := now(); new.acknowledged_by := auth.uid();
    end if;
  end if;
  return new;
end $$;
revoke execute on function public.repair_ack() from public, anon, authenticated;

drop trigger if exists repairs_ack on public.repairs;
create trigger repairs_ack before insert or update on public.repairs
  for each row execute function public.repair_ack();

-- Reports already past "New" count as seen when they were last changed.
alter table public.repairs disable trigger repairs_stamp;
update public.repairs set acknowledged_at = updated_at, acknowledged_by = updated_by
  where acknowledged_at is null and status <> 'new';
alter table public.repairs enable trigger repairs_stamp;

notify pgrst, 'reload schema';
select 'Acknowledge is on' as result;

-- ===== Update 9 (escalate unacknowledged repair reports to management, with quiet hours) =====
-- SmartLogement update 9: escalation. A repair or laundry report that nobody acknowledges
-- within an hour goes to management's phones, marked as escalated. Needs update 8 first.
-- Quiet hours (7 PM to 7 AM building time by default): at night only major reports escalate
-- (marked urgent, laundry room reports, or mentioning a leak, flooding, fire, smoke or gas);
-- the others wait and go out when quiet hours end.
-- Safe to run more than once.

-- Minutes to wait before escalating, per building. Empty (null) turns escalation off.
alter table public.buildings add column if not exists escalate_minutes int default 60;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'buildings_escalate_check') then
    alter table public.buildings add constraint buildings_escalate_check check (escalate_minutes between 5 and 1440);
  end if;
end $$;

-- Quiet hours and the building's time zone. Empty quiet_from or quiet_until turns quiet hours off.
alter table public.buildings add column if not exists quiet_from time default '19:00';
alter table public.buildings add column if not exists quiet_until time default '07:00';
alter table public.buildings add column if not exists time_zone text not null default 'America/Toronto';

-- The person reporting can mark it urgent (leak, flooding, fire or smoke, gas smell).
alter table public.repairs add column if not exists urgent boolean not null default false;

-- Escalating a report doesn't count as someone changing it: only people's own changes are stamped.
create or replace trigger repairs_stamp before update on public.repairs for each row
  when (auth.uid() is not null) execute function public.stamp_update();

create index if not exists repairs_unseen on public.repairs (building_id, created_at)
  where status = 'new' and acknowledged_at is null and escalated_at is null;

-- Every 5 minutes the database asks the notify function to look for reports waiting too long.
-- For a new building, put that project's address and publishable key here (same as the daily reminders).
do $$ begin
  create extension if not exists pg_net with schema extensions;
  create extension if not exists pg_cron;
  perform cron.schedule('sl-escalate', '*/5 * * * *',
    $c$select net.http_post(
         url := 'https://upfqencpfdcxfjjhemmd.supabase.co/functions/v1/notify',
         headers := '{"Content-Type":"application/json","apikey":"sb_publishable_yKJk2WmRvcvy0PEubEckrg_vF_GV3eQ"}'::jsonb,
         body := '{"kind":"escalate"}'::jsonb)$c$);
exception when others then raise notice 'Escalation was not scheduled: %', sqlerrm;
end $$;

notify pgrst, 'reload schema';
select 'Escalation to management is on' as result;

-- ===== Update 10 (jobs on chosen weekdays, reminder time per job) =====
-- SmartLogement update 10: jobs on chosen weekdays (like the garbage bins every Tuesday and Thursday)
-- and a reminder time for each job, on the day itself or the evening before. Needs updates 5 and 9 first.
-- Reminders are now checked every hour, so each job goes out at its own time in the building's time zone.
-- Jobs made before this update keep their 8 AM reminder. Safe to run more than once.

-- Days of the week the job happens on (0 = Sunday ... 6 = Saturday). Empty for ordinary jobs.
alter table public.jobs add column if not exists weekdays smallint[];
-- Hour of the reminder (0 to 23, building time) and whether it goes out the day before.
alter table public.jobs add column if not exists remind_hour smallint not null default 8;
alter table public.jobs add column if not exists remind_days_before smallint not null default 0;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'jobs_weekdays_check') then
    alter table public.jobs add constraint jobs_weekdays_check check (weekdays is null or (
      cardinality(weekdays) between 1 and 7 and weekdays <@ '{0,1,2,3,4,5,6}'::smallint[]
      and repeat_every = 1 and repeat_unit = 'week'));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'jobs_remind_check') then
    alter table public.jobs add constraint jobs_remind_check check (remind_hour between 0 and 23 and remind_days_before between 0 and 1);
  end if;
end $$;

-- Next date after "from" that falls on one of the job's weekdays.
create or replace function public.next_weekday(from_d date, days smallint[]) returns date
language sql immutable as $$
  select min(d)::date from generate_series(from_d + 1, from_d + 7, interval '1 day') d
  where extract(dow from d)::smallint = any(days)
$$;

-- Mark a job done: a weekday job moves to its next weekday, another repeating job to its next date,
-- a one-time job is finished. Marking it the evening before counts for that day.
create or replace function public.job_done(job uuid) returns void
language plpgsql security definer set search_path = public as $$
declare j jobs; d date; today date; step interval; tz text;
begin
  select * into j from jobs where id = job;
  if j.id is null then raise exception 'not found'; end if;
  if coalesce(my_role(j.building_id), '') not in ('staff','mgmt') then raise exception 'not allowed'; end if;
  select coalesce(nullif(time_zone, ''), 'America/Toronto') into tz from buildings where id = j.building_id;
  today := (now() at time zone coalesce(tz, 'America/Toronto'))::date;
  if j.repeat_every is null then
    update jobs set done = true, last_done_at = now(), last_done_by = auth.uid() where id = job;
    return;
  end if;
  if j.weekdays is not null then
    d := next_weekday(greatest(j.next_due, today), j.weekdays);
  else
    step := (j.repeat_every || ' ' || j.repeat_unit)::interval;
    d := j.next_due;
    loop d := (d + step)::date; exit when d > today; end loop;
  end if;
  update jobs set next_due = d, last_done_at = now(), last_done_by = auth.uid(), reminded_on = null where id = job;
end $$;
revoke execute on function public.job_done(uuid) from public, anon;
grant execute on function public.job_done(uuid) to authenticated;

-- Job reminders: every hour instead of once a day at 8 AM. The notify function sends each job at its own
-- hour, once. For a new building, put that project's address and publishable key here.
do $$ begin
  create extension if not exists pg_net with schema extensions;
  create extension if not exists pg_cron;
  perform cron.schedule('sl-daily-reminders', '0 * * * *',
    $c$select net.http_post(
         url := 'https://upfqencpfdcxfjjhemmd.supabase.co/functions/v1/notify',
         headers := '{"Content-Type":"application/json","apikey":"sb_publishable_yKJk2WmRvcvy0PEubEckrg_vF_GV3eQ"}'::jsonb,
         body := '{"kind":"due"}'::jsonb)$c$);
exception when others then raise notice 'Hourly reminders were not scheduled: %', sqlerrm;
end $$;

notify pgrst, 'reload schema';
select 'Weekday jobs and reminder times are on' as result;
