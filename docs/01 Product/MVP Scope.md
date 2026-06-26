# 📦 MVP Scope

## MVP Definition

The Minimum Viable Product ships the core loop: **Search → Discover → Vibe → Save**.

---

## ✅ In Scope (v1)

### Pages
- **Home Page** — Hero, trending books, featured vibes
- **Search Page** — Search bar + results grid (Google Books API)
- **Book Page** — Full book details + AI vibe profile + recommendations
- **Profile Page** — Saved books, reviews, favorite quotes

### Features

| Feature | Priority | API |
|---------|----------|-----|
| Book search | P0 | Google Books |
| Book detail page | P0 | Google Books |
| AI vibe profile generation | P0 | OpenAI |
| Song recommendations | P1 | OpenAI + Spotify |
| Same-vibe movies/series | P1 | OpenAI + TMDB |
| Confirmed adaptations | P1 | TMDB |
| User authentication | P0 | Supabase Auth |
| Save books to profile | P1 | Supabase Postgres |
| Write reviews | P1 | Supabase Postgres |
| Save favorite quotes | P2 | Supabase Postgres |

### Auth
- Email/password signup and login
- Google OAuth
- Protected routes for profile actions

### Data
- Books fetched from Google Books API (not stored locally for MVP)
- AI-generated content cached in Supabase after first generation
- User data (reviews, saves, quotes) persisted in Supabase

---

## ❌ Out of Scope (Post-MVP)

- Social features (following users, activity feed)
- Book lists / shelves
- Reading progress tracking
- Notifications
- Community-curated vibe tags
- Advanced search filters (by vibe, mood, etc.)
- Mobile app
- Internationalization
- Admin dashboard
- Content moderation system

---

## Success Criteria

- [ ] User can search and find any book via Google Books
- [ ] Every book page shows an AI-generated vibe profile
- [ ] Song recommendations load with Spotify embeds
- [ ] Same-vibe movies/series display with poster art
- [ ] User can sign up, log in, and manage profile
- [ ] User can save books, write reviews, and save quotes
- [ ] Page load time < 2 seconds on 4G connection
- [ ] Lighthouse score > 90 (Performance)

---

## Related Docs

- [[Product Vision]] — Why we're building this
- [[User Flow]] — How users navigate the MVP
- [[Feature Roadmap]] — What comes after MVP
- [[Database Schema]] — Data model for MVP features
- [[API Routes]] — Backend endpoints needed

---

*Last updated: 2026-06-26*
