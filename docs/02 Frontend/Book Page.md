# 📖 Book Page

## Overview

The Book Page is the core experience of PageVibe. It combines book metadata with AI-generated vibe content and cross-media recommendations.

---

## Layout

```
┌─────────────────────────────────────────┐
│  Navbar                                 │
├─────────────────────────────────────────┤
│                                         │
│  ┌──────────┐  Book Title               │
│  │          │  Author(s)                │
│  │  Cover   │  Format · Year · Pages    │
│  │  Image   │  Publisher                │
│  │          │  [Save] [Share]           │
│  └──────────┘                           │
│                                         │
│  Description / Synopsis                 │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  🎭 VIBE PROFILE                        │
│  ┌─────────────────────────────────┐    │
│  │ Mood: Melancholic, Hopeful      │    │
│  │ Pacing: Slow burn               │    │
│  │ Atmosphere: Rainy, intimate     │    │
│  │ Themes: Loss, redemption, love  │    │
│  │ Vibe Tags: 🌧️ 💔 🌅             │    │
│  │ One-line: "A quiet ache that    │    │
│  │  blooms into something warm"    │    │
│  └─────────────────────────────────┘    │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  🎵 SONG RECOMMENDATIONS               │
│  ┌──────┐ ┌──────┐ ┌──────┐            │
│  │Song 1│ │Song 2│ │Song 3│            │
│  │Embed │ │Embed │ │Embed │            │
│  └──────┘ └──────┘ └──────┘            │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  🎬 SCREEN MATCHES                      │
│  Confirmed Adaptations (if any)         │
│  Same-Vibe Movies & Series              │
│  ┌──────┐ ┌──────┐ ┌──────┐            │
│  │Poster│ │Poster│ │Poster│            │
│  │Title │ │Title │ │Title │            │
│  └──────┘ └──────┘ └──────┘            │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  ⭐ USER REVIEWS                        │
│  [Write a Review]                       │
│  Review 1...                            │
│  Review 2...                            │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  💬 FAVORITE QUOTES                     │
│  [Add a Quote]                          │
│  "Quote text..." — p. 42               │
│                                         │
├─────────────────────────────────────────┤
│  Footer                                │
└─────────────────────────────────────────┘
```

---

## Sections Detail

### Book Header
- Cover image (high-res from Google Books)
- Title, subtitle
- Author(s) with link to author search
- Format badge (Novel, Manga, Light Novel, etc.)
- Publication year, page count, publisher
- ISBN
- Save button (authenticated) and Share button

### Vibe Profile
- Generated on first visit, then cached
- Displays: mood tags, pacing description, atmosphere, themes, vibe emoji tags
- One-line vibe summary
- "Regenerate" button (rate-limited)
- Source: [[Vibe Prompt]] via [[AI Pipeline]]

### Song Recommendations
- 3–5 songs that match the book's vibe
- Spotify embed players (30-sec preview)
- Song title, artist, album art
- Source: [[Song Prompt]] via [[AI Pipeline]] + Spotify search

### Screen Matches
- **Confirmed Adaptations**: Direct adaptations (anime, live-action, film)
- **Same-Vibe**: AI-matched movies/series with similar emotional tone
- TMDB poster, title, year, type badge
- Source: [[Screen Match Prompt]] via [[AI Pipeline]] + TMDB search

### User Reviews
- Star rating (1–5) + text review
- Sorted by most recent
- Only authenticated users can post
- Edit/delete own reviews

### Favorite Quotes
- Text excerpt + optional page number
- Submitted by authenticated users
- Displayed in styled quote blocks

---

## Data Loading Strategy

| Section | Strategy | Cache |
|---------|----------|-------|
| Book details | SSR (server component) | ISR 24h |
| Vibe profile | On-demand API call | DB cache (permanent) |
| Song recs | On-demand API call | DB cache (permanent) |
| Screen matches | On-demand API call | DB cache (permanent) |
| Reviews | Client-side fetch | No cache |
| Quotes | Client-side fetch | No cache |

---

## Route

```
app/book/[id]/page.tsx → Book Page (/book/[googleBooksId])
```

---

## Component Dependencies

- `BookHeader` — [[Components]]
- `VibeProfileCard` — [[Components]]
- `SongCard` — [[Components]]
- `ScreenMatchCard` — [[Components]]
- `ReviewForm` / `ReviewCard` — [[Components]]
- `QuoteCard` / `QuoteForm` — [[Components]]

---

## Related Docs

- [[Search Page]] — How users arrive here
- [[AI Pipeline]] — How vibe content is generated
- [[Vibe Prompt]] · [[Song Prompt]] · [[Screen Match Prompt]] — Prompt details
- [[API Routes]] — Backend endpoints
- [[Database Schema]] — Cached vibe data model

---

*Last updated: 2026-06-26*
