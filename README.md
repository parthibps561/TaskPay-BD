# TaskPay BD — Next.js Starter

This is a starter scaffold for the TaskPay BD project.

## Included
- Next.js App Router + TypeScript
- Responsive starter home page
- Supabase browser and server client helpers
- Environment variable template
- Git ignore rules for local secrets and build files

## Run locally
1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add the Supabase Project URL and publishable/anon key to `.env.local`.
5. Run `npm run dev` and open `http://localhost:3000`.

## Supabase safety
- Use the publishable/anon key in the browser with correct Row Level Security (RLS) policies.
- Never expose the `service_role` key in browser code or commit it to GitHub.
- Do not trust client-side wallet balances, task completion, referral rewards, or withdrawal approvals. These must be validated by trusted server-side code and database policies.

## Existing database
This starter does not create or modify database tables. It assumes the Supabase tables already exist. Review the existing schema and RLS policies before connecting app features.
