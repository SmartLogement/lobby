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
