# 🧭 Decisions

## Overview

Architectural Decision Records (ADRs) for PageVibe. Each decision documents the context, options considered, and rationale.

---

## Decision Template

```markdown
### DEC-XXX: [Decision Title]
- **Date**: YYYY-MM-DD
- **Status**: ✅ Accepted / ⏳ Pending / ❌ Superseded
- **Context**: Why this decision was needed
- **Options**:
  1. Option A — pros/cons
  2. Option B — pros/cons
- **Decision**: What was chosen
- **Rationale**: Why this option was selected
- **Consequences**: Impact of this decision
```

---

## Decisions

### DEC-001: Next.js as Full-Stack Framework
- **Date**: 2026-06-26
- **Status**: ✅ Accepted
- **Context**: Need a framework that handles both frontend and backend with good performance and developer experience.
- **Options**:
  1. **Next.js** — Full-stack, great DX, Vercel deployment, App Router, Server Components
  2. **Remix** — Good DX, nested routing, but smaller ecosystem
  3. **Separate frontend/backend** — More flexibility but more complexity and infrastructure
- **Decision**: Next.js with App Router
- **Rationale**: Best ecosystem for our stack (Vercel, Supabase, shadcn/ui). Server Components reduce client-side JS. App Router is the future of Next.js.
- **Consequences**: Locked into Vercel ecosystem (good for our scale). Must learn App Router patterns.

---

### DEC-002: Supabase over Custom Auth + DB
- **Date**: 2026-06-26
- **Status**: ✅ Accepted
- **Context**: Need auth + database with minimal infrastructure management.
- **Options**:
  1. **Supabase** — Postgres + Auth + Realtime + Storage in one service
  2. **Firebase** — NoSQL (Firestore), good auth, but no SQL
  3. **Custom (Postgres + NextAuth)** — Full control but more setup
- **Decision**: Supabase (Postgres + Auth)
- **Rationale**: SQL database (Postgres) is better for our relational data model. Built-in auth saves significant development time. Free tier is generous. Prisma works great with Supabase Postgres.
- **Consequences**: Dependency on Supabase. RLS adds complexity. Migration path exists to plain Postgres if needed.

---

### DEC-003: Prisma as ORM
- **Date**: 2026-06-26
- **Status**: ✅ Accepted
- **Context**: Need type-safe database access with migration management.
- **Options**:
  1. **Prisma** — Type-safe, schema-first, great DX, auto-generates types
  2. **Drizzle** — Lighter, SQL-like API, better performance
  3. **Raw SQL** — Full control, no abstraction overhead
- **Decision**: Prisma
- **Rationale**: Best TypeScript integration. Schema-first approach matches our documentation-first workflow. Excellent migration tooling. Most team-friendly for our project size.
- **Consequences**: Slightly heavier than Drizzle. Connection pooling needed with Supabase (use pgbouncer URL).

---

### DEC-004: Cache-Aside for AI Content
- **Date**: 2026-06-26
- **Status**: ✅ Accepted
- **Context**: AI generation is expensive ($0.01/book) and slow (2-5 seconds). Need a caching strategy.
- **Options**:
  1. **Cache-aside (lazy)** — Generate on first request, cache permanently
  2. **Pre-compute** — Generate for all books proactively
  3. **TTL cache** — Generate and expire after N days
- **Decision**: Cache-aside with permanent storage
- **Rationale**: Only generates for books users actually search (cost-efficient). Permanent cache avoids re-generation costs. Regeneration available via explicit user action (rate-limited).
- **Consequences**: First visitor to any book page waits 2-5 seconds for AI generation. All subsequent visitors get instant response.

---

### DEC-005: Dark Mode Default
- **Date**: 2026-06-26
- **Status**: ✅ Accepted
- **Context**: Need to decide on default color scheme.
- **Options**:
  1. **Dark mode default** — Matches "vibe" aesthetic, easier on eyes for reading
  2. **Light mode default** — More traditional, better for accessibility
  3. **System preference** — Follow OS setting
- **Decision**: Dark mode as default, light mode post-MVP
- **Rationale**: Dark mode better suits the "vibe" brand aesthetic. Book/media discovery apps trend dark (Spotify, Netflix, Letterboxd). Reduces scope for MVP by only designing one theme.
- **Consequences**: Must ensure sufficient contrast for accessibility. Light mode becomes a post-MVP feature.

---

## Related Docs

- [[Daily Log]] — Development progress
- [[Product Vision]] — Product context for decisions
- [[Backend Architecture]] — Technical architecture

---

*Last updated: 2026-06-26*
