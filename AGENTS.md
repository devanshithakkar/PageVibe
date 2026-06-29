# PageVibe Agent Instructions

## Project

PageVibe is a Next.js full-stack app where users search books, novels, manga,
manhwa, light novels, and web novels.

Each book page shows:

- book details
- author info
- AI-generated vibe profile
- song recommendations
- confirmed adaptations
- same-vibe movies/series
- user reviews
- favorite quotes
- saved items on profile

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase Postgres
- Prisma
- Supabase Auth
- Gemini API
- Google Books API
- Apple iTunes Search API
- TMDB API
- Vercel

## Working Rules

- Read /docs/PageVibe Home.md before major changes.
- Read relevant docs inside /docs before each phase.
- Make a short implementation plan before editing.
- Do not rewrite unrelated files.
- Make small focused changes only.
- Use TypeScript.
- Keep components modular.
- Validate API input with Zod.
- Never expose server-only environment variables to client code.
- Do not commit .env.local.
- Update docs if architecture changes.
- Run npm run lint and npm run build after changes when possible.
- Do not implement multiple major phases in one task.

## Current Build Order

1. Obsidian docs vault
2. Static frontend UI
3. Database schema
4. Supabase Auth
5. Book search
6. AI vibe engine
7. Song recommendation engine
8. Movie/series engine
9. Reviews and quotes
10. Saved items and profile
11. Testing
12. Security
13. Deployment
