# Bugs

Track known defects and reproduction notes.

## Template

- Title:
- Area:
- Steps to reproduce:
- Expected:
- Actual:
- Status:
- Related docs:

## Open Security Notes

- Title: OpenAI API quota is exhausted
- Area: AI vibe generation
- Steps to reproduce: Generate a vibe for a stored book without a cached
  `VibeProfile`.
- Expected: OpenAI returns structured output and PageVibe caches it.
- Actual: OpenAI returns `429 insufficient_quota`; no profile is written.
- Status: Superseded by the Gemini provider migration; verify generation after
  `GEMINI_API_KEY` is configured in Vercel.
  PageVibe now returns a clear `503` quota message and logs only redacted event
  metadata.
- Related docs: [[AI Pipeline]], [[Vibe Prompt]], [[Deployment Checklist]]

- Title: Moderate dependency advisories require upstream-safe upgrade path
- Area: Dependencies
- Steps to reproduce: Run `npm audit --audit-level=high`.
- Expected: No dependency advisories.
- Actual: Audit reports moderate advisories in transitive `@hono/node-server`
  through Prisma tooling and `postcss` through Next.js; suggested
  `npm audit fix --force` would install breaking/downgraded versions.
- Status: Open, monitor upstream and resolve during dependency maintenance.
- Related docs: [[Security Checklist]], [[Deployment Checklist]]

- Title: AI route rate limiting is process-local
- Area: API security
- Steps to reproduce: Deploy multiple server instances and send AI generation
  requests across instances.
- Expected: A shared rate limit should apply across all instances.
- Actual: Phase 12 uses in-memory per-process buckets as a basic guard.
- Status: Open, replace with shared storage or platform rate limiting before
  production scale.
- Related docs: [[Security Checklist]], [[API Routes]]

## Resolved

- Title: Readable profile slugs crashed the profile page
- Area: Profile database lookup
- Steps to reproduce: Sign in with Google and open
  `/profile/rishitbanker314`.
- Expected: The profile loads by username or email prefix.
- Actual: Prisma compared the readable slug against the UUID `User.id` column,
  PostgreSQL rejected the cast, and the route rendered the global error page.
- Status: Resolved by adding the ID predicate only when Zod validates the slug
  as a UUID. Covered by regression tests and verified against production.
- Related docs: [[Profile Page]], [[Database Schema]], [[Testing Checklist]]

- Title: Google OAuth returned to the home page without creating a session
- Area: Authentication
- Steps to reproduce: Start Google sign-in, complete Google consent, then open
  a search result.
- Expected: Supabase returns to `/auth/callback`, exchanges the code, and keeps
  the user signed in.
- Actual: Supabase fell back to `/`, so the authorization code was ignored and
  protected requests returned `401`.
- Status: Resolved by forwarding validated OAuth codes from `/` to the existing
  secure callback. Covered by a regression test and deployed to production.
- Related docs: [[Auth Flow]], [[Testing Checklist]]

## Related Notes

- [[Bug Fix Prompts]]
- [[Testing Checklist]]
