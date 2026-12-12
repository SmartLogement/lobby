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
