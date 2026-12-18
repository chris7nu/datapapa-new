# DATAPAPA — New website starter

This is a fresh Next.js starter for the new DATAPAPA website. It does not use the old website source code or old database.

## Local setup

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add the new Supabase Project URL and Publishable Key.
5. Run `npm run dev`.

## Environment variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Only the Supabase publishable key belongs in the browser. Never add a Supabase secret/service_role key or database password to this project.

## Routes

- `/` public storefront starter
- `/login` administrator sign-in starter
- `/admin` administrator dashboard starter

The dashboard modules and customer checkout are scaffolds and must be completed and tested before production launch. Supabase RLS policies remain essential; client-side checks are not a security boundary.
