# Security Checklist

Security work should happen throughout the build, not only at launch.

## Phase 12 Review

- Secret scan found no committed Gemini, TMDB, Supabase service-role,
  or database secret values.
- `.env`, `.env.local`, and `.env.*.local` are ignored while `.env.example`
  remains committed with placeholders only.
- Browser code only reads `NEXT_PUBLIC_SUPABASE_URL`,
  `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_APP_URL`.
- Server-only provider keys remain in backend modules.
- Write APIs require Supabase Auth before mutation.
- `POST /api/books` now requires auth before creating/reusing a database book.
- Public profile API responses redact user email.
- User-generated reviews and quotes render as React text, not raw HTML.
- Quote input is capped at 300 characters with Zod.
- AI generation routes have basic per-IP rate limiting and return `429` with
  `Retry-After`.
- Baseline security headers are configured in `next.config.ts`.

## Checklist

- [x] Server-only keys are never exposed to client code.
- [x] `.env.local` is not committed.
- [x] API inputs are validated with Zod.
- [x] Auth-protected writes reject unauthenticated users.
- [x] External API failures use generic client-facing errors.
- [x] AI prompts avoid private data unless required.
- [x] AI generation routes have basic rate limiting.
- [x] User-generated content is escaped by React rendering.
- [x] Quote length limit is enforced.
- [x] Public profile response avoids exposing email.
- [x] No admin routes currently exist.
- [ ] Supabase row-level security policies must be reviewed in the Supabase
  dashboard before production deployment.
- [ ] Replace in-memory rate limiting with shared storage for multi-instance
  production deployments.

## Related Notes

- [[Auth Flow]]
- [[API Routes]]
- [[AI Safety Rules]]
- [[Deployment Checklist]]
