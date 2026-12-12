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
