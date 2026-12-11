# SmartLogement

A small web app for one apartment building: package alerts and a noticeboard, in English and French.

- Open it at https://smartlogement.github.io/lobby/
- Tenants sign in with an email link, then join with the building's code. Management approves each new member.
- Data lives in a Supabase project. `supabase/schema.sql` holds the tables and access rules.
- `config.js` holds the project address and the publishable key, which is meant to be public: it only allows what the database rules allow.
