# Global Sports Hub — starter project

A responsive React + TypeScript + Tailwind starter for a global sports media website.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Build

Run `npm run build`.

## Supabase setup

1. Create a Supabase project.
2. Copy the Project URL and anon/public key into `.env.local`.
3. Use `supabase/schema.sql` as a starting schema in the Supabase SQL Editor.
4. Review all RLS policies before production. Do not expose service-role keys in browser code.

Example `.env.local`:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

## Important before launch

- The displayed stories and match cards are demo content, not live reporting or live scores.
- Replace demo stories with original or licensed reporting.
- Connect a licensed sports data provider for fixtures, scores and standings.
- Configure admin authentication and restrictive database policies before publishing.
- Add Adsterra, Monetag and Amazon Associates only after account approval and review their current terms.
- Keep private API keys on a secure server, never in `VITE_` environment variables.
- Add and test privacy, cookie, affiliate and advertising disclosures.

## Project structure

- `src/App.tsx` — homepage and page sections
- `src/data.ts` — sample editorial content and sports list
- `src/lib/supabase.ts` — optional Supabase client
- `supabase/schema.sql` — starter database schema
