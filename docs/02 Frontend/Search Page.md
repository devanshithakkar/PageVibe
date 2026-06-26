# 🔍 Search Page

## Overview

The search page displays results from the Google Books API in a responsive grid. It supports text search with debounced input and format filtering.

---

## Layout

```
┌─────────────────────────────────────────┐
│  Navbar                                 │
├─────────────────────────────────────────┤
│  Search Bar (pre-filled with query)     │
│  Format Filters: All | Novel | Manga…  │
├─────────────────────────────────────────┤
│                                         │
│  Results Count: "42 results for 'dune'" │
│                                         │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐  │
│  │ Book │ │ Book │ │ Book │ │ Book │  │
│  │ Card │ │ Card │ │ Card │ │ Card │  │
│  └──────┘ └──────┘ └──────┘ └──────┘  │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐  │
│  │ Book │ │ Book │ │ Book │ │ Book │  │
│  │ Card │ │ Card │ │ Card │ │ Card │  │
│  └──────┘ └──────┘ └──────┘ └──────┘  │
│                                         │
│  [Load More] or Infinite Scroll         │
│                                         │
├─────────────────────────────────────────┤
│  Footer                                │
└─────────────────────────────────────────┘
```

---

## Behavior

### Search
- Query passed via URL param: `/search?q=dune`
- Debounced input (300ms) triggers API call
- Results fetched from `/api/books/search?q=...`
- Backend proxies to Google Books API

### Format Filters
- All (default)
- Novel
- Manga
- Manhwa
- Light Novel
- Web Novel
- Format filtering done client-side on Google Books categories or via additional metadata

### Results Display
- Responsive grid: 4 cols (desktop), 3 cols (tablet), 2 cols (mobile)
- Each BookCard shows: cover thumbnail, title, author(s), format badge, publication year
- Click → navigate to `/book/[googleBooksId]`

### Empty & Loading States
- **Loading**: Skeleton card grid (8 cards)
- **No results**: Friendly message + search suggestions
- **Error**: Toast notification + retry button

---

## Component Dependencies

- `SearchBar` — [[Components]]
- `BookCard` — [[Components]]
- `FormatFilter` — [[Components]]
- `SkeletonCard` — [[Components]]

---

## Route

```
app/search/page.tsx → Search Page (/search?q=...)
```

---

## Related Docs

- [[Home Page]] — Where search is initiated
- [[Book Page]] — Where search results link to
- [[API Routes]] — `/api/books/search` endpoint
- [[External APIs]] — Google Books API details

---

*Last updated: 2026-06-26*
