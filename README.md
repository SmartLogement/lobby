# SmartLogement

A small web app for one apartment building: package alerts and a noticeboard, in English and French.

- Open it at https://smartlogement.ca/ (the old address smartlogement.github.io/lobby forwards there)
- Tenants join by opening the building's join link (`https://smartlogement.ca/?join=CODE`) or typing the code. No email: the app makes an account saved on that phone. Management approves each new member. To move to another phone, use Get my phone code.
- Data lives in a Supabase project. `supabase/schema.sql` holds the tables and access rules.
- `config.js` holds the project address and the publishable key, which is meant to be public: it only allows what the database rules allow.

## Building photo

The welcome screens show `building.jpg`. To use another photo, replace that file (about 640 pixels wide, under 100 KB) and change `building.jpg?v=1` to `?v=2` in `index.html` so phones load the new one.
