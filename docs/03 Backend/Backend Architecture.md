# Backend Architecture

PageVibe backend code should be predictable, typed, and layered.

## Direction

- Route handlers expose HTTP boundaries.
- Services contain business rules.
- Repositories contain Prisma database access.
- Zod validates external input.
- Server-only environment variables must never cross into client components.

## Initial Modules

- Book search
- Book detail caching
- AI vibe generation
- Song recommendations
- Screen recommendations
- Reviews and quotes
- Saved items

## Related Notes

- [[API Routes]]
- [[Auth Flow]]
- [[Database Schema]]
- [[External APIs]]
