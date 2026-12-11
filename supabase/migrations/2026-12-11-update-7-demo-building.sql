-- SmartLogement update 7: a demo building for Google Play's reviewers and for sales demos.
-- Anyone who joins the demo building with code DEMO26 is let in right away as a tenant,
-- so they can try the app without waiting for approval. Your real building doesn't change.
-- Safe to run more than once.

alter table buildings add column if not exists demo boolean not null default false;

create or replace function public.join_building(code text, unit_no text, name text)
returns uuid language plpgsql security definer set search_path = 'public' as $$
declare b uuid; is_demo boolean; is_first boolean;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select id, demo into b, is_demo from buildings where join_code = upper(trim(code));
  if b is null then raise exception 'unknown code'; end if;
  select not exists (select 1 from members where building_id = b and approved) into is_first;
  if is_demo then is_first := false; end if;
  insert into members (user_id, building_id, unit, display_name, role, approved)
  values (auth.uid(), b, upper(trim(unit_no)), nullif(trim(name), ''),
          case when is_first then 'mgmt' else 'tenant' end, is_first or is_demo)
  on conflict (user_id, building_id) do update
    set unit = excluded.unit, display_name = excluded.display_name;
  return b;
end $$;

insert into buildings (name, join_code, demo)
select 'Immeuble démo · Demo building', 'DEMO26', true
where not exists (select 1 from buildings where join_code = 'DEMO26');

-- Sample notices and packages, added once.
with b as (select id from buildings where join_code = 'DEMO26')
insert into notices (building_id, title, body, category, pinned)
select b.id, x.title, x.body, x.cat, x.pin from b, (values
  ('Bienvenue · Welcome', 'Ceci est un immeuble de démonstration. Essayez les onglets Colis, Babillard et Réparations. · This is a demo building. Try the Packages, Noticeboard and Repairs tabs.', 'general', true),
  ('Lavage des fenêtres · Window cleaning', 'Mardi de 9 h à 12 h. · Tuesday from 9 AM to noon.', 'work', false),
  ('Fête de quartier · Block party', 'Samedi à 14 h dans la cour. · Saturday at 2 PM in the courtyard.', 'event', false)
) as x(title, body, cat, pin)
where not exists (select 1 from notices n where n.building_id = b.id);

with b as (select id from buildings where join_code = 'DEMO26')
insert into packages (building_id, unit, carrier, size, spot, source)
select b.id, '100', x.c, x.s, x.p, 'app' from b, (values ('canadapost','small','shelf'), ('amazon','medium','mailroom')) as x(c, s, p)
where not exists (select 1 from packages k where k.building_id = b.id);

select name, join_code, demo from buildings order by created_at;
