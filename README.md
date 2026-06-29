# PageVibe

PageVibe is a fresh full-stack Next.js setup for a future book discovery and
vibe recommendation app. This repository currently contains project
infrastructure only.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma with PostgreSQL configuration
- Supabase client dependency
- Gemini, Google Books, and TMDB environment placeholders

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

Copy `.env.example` to `.env.local` and fill values locally when integrations are
implemented. Do not commit secret values.

## Validation

- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`

## Current Scope

No product features, database models, authentication, or external API calls are
implemented yet.
