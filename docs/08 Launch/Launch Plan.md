# Launch Plan

The launch plan coordinates final readiness across product, engineering,
security, database operations, and Vercel. Follow [[Deployment Checklist]] as
the executable runbook.

## Prepare

- Confirm the MVP still matches [[MVP Scope]].
- Complete [[Testing Checklist]] and [[Security Checklist]].
- Create separate Supabase Preview and Production environments.
- Create, review, and commit the initial Prisma migration.
- Configure Vercel variables without copying secrets into Git or docs.
- Deploy to Preview and finish all smoke tests.
- Record the database backup and rollback owner before production migration.

## Release

1. Freeze unrelated changes for the release window.
2. Run the local release gate on the exact release commit.
3. Back up Supabase Production.
4. Apply committed migrations with `npm run db:migrate:deploy` from protected CI
   or a controlled release environment.
5. Create or promote the Vercel Production deployment.
6. Verify metadata, `/robots.txt`, `/sitemap.xml`, and critical user flows.
7. Watch Vercel logs for at least 15 minutes before confirming the release.

## Roll Back

Use the rollback checklist in [[Deployment Checklist]]. A Vercel rollback only
restores application code. Database recovery is a separate decision and must
use the prepared backup or a reviewed forward migration.

## After Launch

- Recheck critical flows and error logs after one hour and the next day.
- Log launch issues in [[Bugs]].
- Record operational decisions in [[Decisions]].
- Review user feedback and update [[Feature Roadmap]].
