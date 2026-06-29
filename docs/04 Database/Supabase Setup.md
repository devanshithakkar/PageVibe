# Supabase Setup

Supabase will provide Postgres first, then Auth in a later phase. This phase is
documentation and migration readiness only: do not add real secrets, auth code,
API routes, or external API calls.

## Manual Setup Checklist

1. Create a Supabase project from the Supabase dashboard.
2. Open the project settings and copy the Postgres connection string.
3. Create `.env.local` locally from `.env.example`.
4. Paste the Postgres connection string into `DATABASE_URL`.
5. Copy the project URL into `NEXT_PUBLIC_SUPABASE_URL`.
6. Copy the public anon key into `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
7. Copy the service role key into `SUPABASE_SERVICE_ROLE_KEY`.
8. Keep `.env.local` local only. It is ignored by Git and must not be committed.

## Required Environment Variables

```bash
DATABASE_URL=""
NEXT_PUBLIC_SUPABASE_URL=""
NEXT_PUBLIC_SUPABASE_ANON_KEY=""
SUPABASE_SERVICE_ROLE_KEY=""
AI_PROVIDER="gemini"
GEMINI_API_KEY=""
GOOGLE_BOOKS_API_KEY=""
TMDB_API_KEY=""
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## Migration Commands

After manually creating the Supabase project and filling `.env.local`, run:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

Then inspect the generated database tables with:

```bash
npx prisma studio
```

## Safety Rules

- Do not commit `.env.local`.
- Do not paste real keys into `.env.example`, docs, source code, or chat logs.
- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are public
  client-safe values.
- `DATABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are server-only values.
- Enable row-level security policies when user-owned data and auth are added.
- Test migrations against a safe development database before production.

## Current Status

- Prisma schema exists in `prisma/schema.prisma`.
- Prisma validation passes.
- The initial Supabase project and migration still need to be created manually.

## Related Notes

- [[Auth Flow]]
- [[Database Schema]]
- [[Security Checklist]]
