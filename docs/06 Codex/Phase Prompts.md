# Phase Prompts

Full Codex build sequence for PageVibe. Execute only one major phase per task.

## 1. Obsidian Docs Vault

Create and maintain the documentation vault. Ensure [[PageVibe Home]] links to
product, frontend, backend, database, AI, Codex, dev log, and launch notes.

## 2. Static Frontend UI

Build static pages for [[Home Page]], [[Search Page]], [[Book Page]], and
[[Profile Page]] using [[Design System]] and [[Components]]. Do not connect APIs
yet.

## 3. Database Schema

Design and implement [[Database Schema]], [[Prisma Models]], and
[[Relationships]] using Prisma and Supabase Postgres.

## 4. Supabase Auth

Implement [[Auth Flow]] with Supabase Auth. Protect user-owned writes and avoid
exposing server-only environment variables.

## 5. Book Search

Add Google Books search through server-side [[API Routes]]. Normalize external
data and handle provider failures.

## 6. AI Vibe Engine

Implement [[AI Pipeline]] and [[Vibe Prompt]] for labeled vibe profiles.

## 7. Song Recommendation Engine

Implement [[Song Prompt]] and iTunes metadata enrichment where appropriate.

## 8. Movie/Series Engine

Implement [[Screen Match Prompt]], confirmed adaptation display, and TMDB-backed
same-vibe movie/series metadata.

## 9. Reviews and Quotes

Add user reviews and favorite quotes with validation, ownership, and moderation
considerations.

## 10. Saved Items and Profile

Add saved books, quotes, songs, and screen recommendations to [[Profile Page]].

## 11. Testing

Complete [[Testing Checklist]] for frontend, backend, database, and AI-related
flows.

## 12. Security

Complete [[Security Checklist]], including environment handling, auth policies,
input validation, and API boundaries.

## 13. Deployment

Complete [[Deployment Checklist]] and [[Launch Plan]] for Vercel.
