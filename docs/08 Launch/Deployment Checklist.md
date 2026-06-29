# Deployment Checklist

Use this runbook to prepare and release PageVibe on Vercel with Supabase
Postgres/Auth and Prisma migrations. Phase 13 prepares deployment but does not
perform a production release.

## Current Deployment

- Production URL: `https://pagevibe.vercel.app`
- Vercel project: `devanshithakkars-projects/pagevibe`
- GitHub repository connection: active for `devanshithakkar/PageVibe`
- Production build, static pages, crawl files, and security headers: verified
- Supabase Auth health: verified
- Google OAuth application code and provider: enabled; interactive login pending
- Supabase Session pooler connection: verified
- Initial Prisma migration: applied successfully
- Database-backed search: verified with ten results for `Dune`

## Local Release Gate

- [ ] Use a supported Node.js version for the versions in `package-lock.json`.
- [ ] Install exactly from the lockfile with `npm ci`.
- [ ] Run `npx prisma validate`.
- [ ] Run `npm run test`.
- [ ] Run `npm run lint`.
- [ ] Run `npx tsc --noEmit`.
- [ ] Run `npm run build`.
- [ ] Confirm `.env.example` contains placeholders only.
- [ ] Confirm `.env.local` and `.vercel` remain ignored by Git.
- [ ] Review unresolved launch items in [[Security Checklist]] and [[Bugs]].

`postinstall` runs `prisma generate`, so Vercel receives a Prisma Client that
matches the committed schema. Database migrations are intentionally not part of
the Vercel build command.

## Vercel Project

1. Import the GitHub repository into Vercel.
2. Select Next.js as the framework and keep the repository root as the root
   directory.
3. Keep the install command as `npm install` and build command as `npm run build`.
4. Set the production branch, normally `main`.
5. Add the variables below in Project Settings > Environment Variables.
6. Use separate Supabase projects or databases for Preview and Production.
7. Deploy a Preview first and complete the smoke tests before promoting or
   creating a Production deployment.

Environment changes apply only to new Vercel deployments. Redeploy after adding
or rotating a variable.

## Vercel Environment Variables

| Variable | Exposure | Value and scope |
| --- | --- | --- |
| `DATABASE_URL` | Server only | Supabase Postgres connection string. Use separate Preview and Production databases. |
| `NEXT_PUBLIC_SUPABASE_URL` | Browser safe | Supabase project URL for each Vercel environment. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser safe | Supabase anon/publishable key for each environment. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only | Supabase service-role key. Never prefix with `NEXT_PUBLIC_`. |
| `AI_PROVIDER` | Server only | Set to `gemini`. |
| `GEMINI_API_KEY` | Server only | Gemini API key for vibe and ranking routes. |
| `GEMINI_MODEL` | Server only | Set to `gemini-3.5-flash`. |
| `GEMINI_FALLBACK_MODEL` | Server only | Set to `gemini-2.5-flash`. |
| `GOOGLE_BOOKS_API_KEY` | Server only | Google Books API key for discovery. |
| `TMDB_API_KEY` | Server only | TMDB API key for screen matching. |
| `NEXT_PUBLIC_APP_URL` | Browser safe | Canonical origin, such as `https://pagevibe.example`, with no trailing path. |

Apply the full set to Production. Apply Preview-specific Supabase and database
values to Preview so preview deployments cannot mutate production data. Local
development values belong only in ignored `.env.local`.

## Prisma Migration Process

The repository currently has a Prisma schema but the initial migration must be
created against the development Supabase project before the first release.

1. Back up the target Supabase database and record the restore point.
2. In development, create and review the migration:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

3. Commit `prisma/migrations/**` with the related schema change.
4. Test the committed migration against the separate Preview/staging database:

```bash
npm run db:migrate:deploy
```

5. Review generated SQL for destructive changes and confirm the app remains
   compatible with both the old and new schema during rollout.
6. From protected CI or a controlled release shell with the Production
   `DATABASE_URL`, run `npm run db:migrate:deploy` once before promoting the app.
7. Verify migration status and inspect the data:

```bash
npx prisma migrate status
npx prisma studio
```

Use `prisma migrate deploy` in production. Never use `prisma migrate dev`,
`prisma db push`, or a Preview deployment to mutate the production database.
`migrate deploy` applies migrations but does not generate Prisma Client, which
is why generation remains a separate install step.

## Deployment Checklist

- [ ] Supabase project, database, Auth URLs, and RLS policies are production-ready.
- [ ] A recent database backup and restore procedure are available.
- [ ] Preview uses non-production database and provider credentials.
- [ ] Production variables are present with the exposure rules above.
- [ ] `NEXT_PUBLIC_APP_URL` matches the final HTTPS production origin.
- [ ] Supabase Site URL and allowed redirect URLs match Production and Preview.
- [ ] All local release-gate commands pass on the release commit.
- [ ] Committed Prisma migrations have passed against Preview/staging.
- [ ] Production migration succeeds before app promotion.
- [ ] Vercel deployment logs contain no new build or runtime errors.
- [ ] `/robots.txt` and `/sitemap.xml` use the production origin.

## Smoke Tests

- [ ] Home and search pages load on mobile and desktop.
- [ ] Search returns a known title and opens its book page.
- [ ] Google sign-in, logout, and protected profile behavior work.
- [ ] Vibe, song, and screen generation return cached or new results.
- [ ] Logged-out writes are rejected and authenticated review/quote writes work.
- [ ] Save and unsave work without duplicate records.
- [ ] Error UI provides a retry action and 404 routes render correctly.
- [ ] No secret or private user data appears in browser source or Vercel logs.

## Observability

PageVibe emits structured `request_error` records through `instrumentation.ts`.
The record includes route, method, error digest, and request type, but excludes
headers, bodies, query strings, user content, and environment values.

- [ ] Watch Vercel build and Function logs during deployment.
- [ ] Check for new `request_error` events for the first 15 minutes.
- [ ] Recheck error rate and critical flows after one hour and the next day.
- [ ] Record production incidents in [[Bugs]] without pasting secrets or private data.
- [ ] Add a hosted error-monitoring provider before traffic requires durable
  alerting; console logs are the current baseline, not a full alerting system.

## Rollback Checklist

- [ ] Stop promotion or disable traffic to the failing deployment.
- [ ] Record the failing deployment URL, commit, symptoms, and migration status.
- [ ] If only application code failed, restore the previous Vercel deployment
  from the dashboard or with `vercel rollback <deployment-url>`.
- [ ] Verify home, auth, search, book, write, and profile flows after rollback.
- [ ] Do not assume an application rollback reverses a database migration.
- [ ] For a compatible additive migration, leave the schema in place and roll
  back only the app.
- [ ] For destructive or incompatible database changes, stop writes and use the
  reviewed restore or forward-fix plan; do not improvise a down migration.
- [ ] Monitor logs for at least 15 minutes after recovery.
- [ ] Document the incident and follow-up in [[Bugs]] and [[Decisions]].

## Current Manual Gates

- Create the Supabase Production and Preview environments.
- Commit `prisma/migrations/20260627014338_init` so future Git-based deployments
  retain the applied migration history.
- Complete an end-to-end production Google login.
- Review and enable production RLS policies.
- Replace process-local AI rate limiting before multi-instance production load.
- Add real values directly in Vercel; never add them to source or docs.

## Official References

- [Vercel environment variables](https://vercel.com/docs/environment-variables)
- [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs)
- [Prisma migrate deploy](https://docs.prisma.io/docs/cli/migrate/deploy)
- [Prisma on Vercel](https://docs.prisma.io/docs/orm/prisma-client/deployment/serverless/deploy-to-vercel)

## Related Notes

- [[Launch Plan]]
- [[Security Checklist]]
- [[Testing Checklist]]
- [[Supabase Setup]]
