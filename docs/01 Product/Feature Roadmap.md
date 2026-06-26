# 🗺️ Feature Roadmap

## Overview

Features are organized into phases. Each phase builds on the previous one.

---

## Phase 1: MVP Core (v1.0)

> **Goal**: Ship the core search → vibe → save loop

- [x] Project setup (Next.js, Tailwind, shadcn/ui, Prisma, Supabase)
- [ ] Home page with hero and trending books
- [ ] Book search via Google Books API
- [ ] Book detail page with metadata
- [ ] AI vibe profile generation (OpenAI)
- [ ] Song recommendations (OpenAI + Spotify)
- [ ] Same-vibe movie/series matching (OpenAI + TMDB)
- [ ] Confirmed adaptation lookup (TMDB)
- [ ] Supabase Auth (email + Google OAuth)
- [ ] User profile page
- [ ] Save books to collection
- [ ] Write and view reviews
- [ ] Save favorite quotes

---

## Phase 2: Discovery & Polish (v1.1)

> **Goal**: Make discovery more engaging

- [ ] Browse by vibe tags (e.g., "cozy", "dark academia", "epic")
- [ ] Trending vibes section on home page
- [ ] "More like this" recommendations on Book Page
- [ ] Advanced search filters (format, vibe, year, language)
- [ ] Book lists / custom shelves
- [ ] Share book vibe as social card (OG image generation)
- [ ] Reading status tracking (Want to Read, Reading, Finished)
- [ ] Infinite scroll on search results

---

## Phase 3: Community (v1.2)

> **Goal**: Build social layer

- [ ] User profiles (public)
- [ ] Follow other users
- [ ] Activity feed (what people are saving, reviewing)
- [ ] Upvote/downvote reviews
- [ ] Community-submitted vibe tags
- [ ] Discussion threads per book
- [ ] Weekly "Vibe of the Week" feature
- [ ] Notifications (in-app)

---

## Phase 4: Intelligence (v2.0)

> **Goal**: Personalized AI recommendations

- [ ] Personalized home feed based on saved books
- [ ] "You might vibe with..." recommendations
- [ ] Vibe similarity scoring between books
- [ ] Cross-format recommendations (manga → novel, novel → movie)
- [ ] Reading mood quiz → personalized book list
- [ ] Enhanced AI prompts with user preference context

---

## Phase 5: Platform (v2.5)

> **Goal**: Scale and monetize

- [ ] Admin dashboard
- [ ] Content moderation system
- [ ] API for third-party integrations
- [ ] Mobile app (React Native or PWA)
- [ ] Internationalization (i18n)
- [ ] Publisher partnerships / sponsored placements
- [ ] Premium tier (unlimited AI generations, advanced features)

---

## Priority Matrix

| Impact | Effort | Features |
|--------|--------|----------|
| 🔴 High | 🟢 Low | Search, book page, auth, save |
| 🔴 High | 🟡 Medium | Vibe generation, song recs, screen matches |
| 🟡 Medium | 🟢 Low | Reviews, quotes, trending |
| 🟡 Medium | 🟡 Medium | Browse by vibe, advanced filters |
| 🟢 Low | 🔴 High | Social features, mobile app |

---

## Related Docs

- [[MVP Scope]] — Detailed v1 scope
- [[Product Vision]] — Strategic context
- [[Phase Prompts]] — Build sequence for Antigravity
- [[Pending Tasks]] — Current sprint items

---

*Last updated: 2026-06-26*
