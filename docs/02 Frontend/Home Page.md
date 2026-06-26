# 🏠 Home Page

## Overview

The landing page is the first impression. It should immediately communicate what PageVibe does and invite exploration.

---

## Layout

```
┌─────────────────────────────────────────┐
│  Navbar (Logo, Search, Auth)            │
├─────────────────────────────────────────┤
│                                         │
│  Hero Section                           │
│  "Discover the vibe of every book"      │
│  [Search Bar]                           │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  Trending Books (Horizontal Scroll)     │
│  [Cover] [Cover] [Cover] [Cover] →      │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  Featured Vibes                         │
│  🌙 Dark Academia  ☀️ Cozy  ⚔️ Epic     │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  How It Works (3-step explainer)        │
│  Search → Vibe → Discover              │
│                                         │
├─────────────────────────────────────────┤
│  Footer                                │
└─────────────────────────────────────────┘
```

---

## Sections

### Hero
- Bold headline: "Discover the vibe of every book"
- Subtext: "AI-powered mood profiles, song pairings, and screen matches for books, manga, and more."
- Central search bar with autocomplete
- Animated background or gradient

### Trending Books
- Horizontal scrollable row of book cards
- Data source: Curated list or Google Books trending
- Each card: Cover image, title, author, format badge, vibe tag

### Featured Vibes
- Clickable vibe tags that lead to curated book lists
- Examples: Dark Academia, Cozy, Thriller, Coming-of-age, Epic Fantasy
- Visually distinct with color-coded pills

### How It Works
- 3-step visual explainer
- Step 1: Search for any book
- Step 2: Get an AI vibe profile
- Step 3: Discover matching songs, movies, and more

### Footer
- Links: About, Privacy, Terms, GitHub
- Social links
- Newsletter signup (post-MVP)

---

## Component Dependencies

- `Navbar` — [[Components]]
- `SearchBar` — [[Components]]
- `BookCard` — [[Components]]
- `VibeTag` — [[Components]]
- `Footer` — [[Components]]

---

## Route

```
app/page.tsx → Home Page (/)
```

---

## Related Docs

- [[Search Page]] — Where search results display
- [[Design System]] — Colors, typography, spacing
- [[Components]] — Reusable UI components
- [[API Routes]] — Backend endpoints for trending data

---

*Last updated: 2026-06-26*
