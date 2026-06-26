# 📚 PageVibe — Project Dashboard

> **PageVibe** is a web app where readers discover books, novels, manga, manhwa, light novels, and web novels — and explore AI-generated vibe profiles, song pairings, screen adaptations, and same-vibe media.

---

## 🚀 Quick Links

| Area | Entry Point |
|------|------------|
| 🎯 Product | [[Product Vision]] |
| 🖥️ Frontend | [[Home Page]] · [[Search Page]] · [[Book Page]] · [[Profile Page]] |
| ⚙️ Backend | [[Backend Architecture]] · [[API Routes]] · [[Auth Flow]] |
| 🗄️ Database | [[Database Schema]] · [[Prisma Models]] · [[Supabase Setup]] |
| 🤖 AI | [[AI Pipeline]] · [[Vibe Prompt]] · [[Song Prompt]] · [[Screen Match Prompt]] |
| 🛠️ Antigravity | [[Master Build Prompt]] · [[Phase Prompts]] · [[Agent Rules]] |
| 📓 Dev Logs | [[Daily Log]] · [[Bugs]] · [[Decisions]] · [[Pending Tasks]] |
| 🚢 Launch | [[Deployment Checklist]] · [[Testing Checklist]] · [[Security Checklist]] · [[Launch Plan]] |

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Database | Supabase Postgres |
| ORM | Prisma |
| Auth | Supabase Auth |
| AI | OpenAI API |
| Books Data | Google Books API |
| Music | Spotify API |
| Movies/TV | TMDB API |
| Hosting | Vercel |

---

## 📋 Current Phase

- **Phase**: Project Initialization & Documentation
- **Status**: 🟢 Active
- **Next milestone**: [[MVP Scope]] definition → Database schema → Core API routes

---

## 🗂️ Vault Structure

```
/docs
  /00 Inbox          — Unsorted notes and ideas
  /01 Product        — Vision, scope, flows, roadmap
  /02 Frontend       — Pages, components, design system
  /03 Backend        — Architecture, routes, auth, APIs
  /04 Database       — Schema, models, relationships
  /05 AI             — Prompts, pipeline, safety rules
  /06 Antigravity    — Build prompts, agent rules
  /07 Dev Logs       — Daily logs, bugs, decisions
  /08 Launch         — Checklists and launch plan
```

---

## 🔗 Key Relationships

```mermaid
graph TB
  A[Product Vision] --> B[MVP Scope]
  A --> C[User Flow]
  B --> D[Feature Roadmap]
  C --> E[Frontend Pages]
  E --> F[Backend Architecture]
  F --> G[API Routes]
  F --> H[Database Schema]
  H --> I[Prisma Models]
  G --> J[External APIs]
  G --> K[AI Pipeline]
  K --> L[Vibe Prompt]
  K --> M[Song Prompt]
  K --> N[Screen Match Prompt]
```

---

*Last updated: 2026-06-26*
