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
