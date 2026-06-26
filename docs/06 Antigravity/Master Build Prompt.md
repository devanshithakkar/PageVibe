# 🏗️ Master Build Prompt

## Overview

This is the master prompt used to guide Antigravity (AI coding agent) through building PageVibe. It provides full project context and references to detailed documentation.

---

## Master Context

```
PROJECT: PageVibe
DESCRIPTION: A web app where users search books, novels, manga, manhwa, light novels, and web novels. Each book page shows AI-generated vibe profiles, song recommendations, screen matches, user reviews, and saved collections.

TECH STACK:
- Framework: Next.js 15 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS + shadcn/ui
- Database: Supabase Postgres via Prisma ORM
- Auth: Supabase Auth (email + Google OAuth)
- AI: OpenAI API (GPT-4o)
- Book Data: Google Books API
- Music: Spotify API
- Movies/TV: TMDB API
- Hosting: Vercel

PROJECT STRUCTURE:
src/
  app/                    ← Pages and API routes (App Router)
    page.tsx              ← Home page
    search/page.tsx       ← Search results
    book/[id]/page.tsx    ← Book detail page
    profile/page.tsx      ← User profile
    api/                  ← API Route Handlers
  components/             ← React components
    ui/                   ← shadcn/ui primitives
    layout/               ← Navbar, Footer, containers
    book/                 ← Book-related components
    vibe/                 ← Vibe profile, song, screen components
    user/                 ← Review, quote, profile components
    auth/                 ← Auth modal, guards
  lib/                    ← Utilities and services
    supabase/             ← Supabase client setup
    prisma.ts             ← Prisma client singleton
    openai.ts             ← OpenAI client setup
    api/                  ← API service functions
  types/                  ← TypeScript type definitions

DOCUMENTATION:
- Product: docs/01 Product/
- Frontend: docs/02 Frontend/
- Backend: docs/03 Backend/
- Database: docs/04 Database/
- AI: docs/05 AI/

KEY REFERENCES:
- API Routes: docs/03 Backend/API Routes.md
- Database Schema: docs/04 Database/Database Schema.md
- Prisma Models: docs/04 Database/Prisma Models.md
- AI Prompts: docs/05 AI/
- Components: docs/02 Frontend/Components.md
```

---

## Build Order

Follow [[Phase Prompts]] for the phased build sequence.

---

## Rules for Antigravity

See [[Agent Rules]] for coding standards and behavioral guidelines.

---

## Related Docs

- [[Phase Prompts]] — Step-by-step build phases
- [[Agent Rules]] — Coding standards and guidelines
- [[Bug Fix Prompts]] — Templates for debugging

---

*Last updated: 2026-06-26*
