# 👤 Profile Page

## Overview

The Profile Page is the user's personal dashboard. It displays saved books, reviews, favorite quotes, and account settings.

---

## Layout

```
┌─────────────────────────────────────────┐
│  Navbar                                 │
├─────────────────────────────────────────┤
│                                         │
│  ┌────────┐  Username                   │
│  │ Avatar │  email@example.com          │
│  └────────┘  Member since Jan 2026      │
│              [Edit Profile]             │
│                                         │
├─────────────────────────────────────────┤
│  Tabs: [Saved Books] [Reviews] [Quotes] │
├─────────────────────────────────────────┤
│                                         │
│  Tab Content Area                       │
│                                         │
│  Saved Books:                           │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐  │
│  │ Book │ │ Book │ │ Book │ │ Book │  │
│  └──────┘ └──────┘ └──────┘ └──────┘  │
│                                         │
│  Reviews:                               │
│  ┌─────────────────────────────────┐    │
│  │ Book Title  ⭐⭐⭐⭐             │    │
│  │ Review text...                  │    │
│  │ [Edit] [Delete]                 │    │
│  └─────────────────────────────────┘    │
│                                         │
│  Quotes:                                │
│  ┌─────────────────────────────────┐    │
│  │ "Quote text..." — Book Title    │    │
│  │ Page 42  [Delete]               │    │
│  └─────────────────────────────────┘    │
│                                         │
├─────────────────────────────────────────┤
│  Footer                                │
└─────────────────────────────────────────┘
```

---

## Tabs

### Saved Books
- Grid of BookCards the user has saved
- Click to navigate to Book Page
- Unsave button on hover
- Sort: Most recent first

### My Reviews
- List of user's reviews
- Each shows: book title, rating, review text, date
- Edit and Delete actions
- Click book title → Book Page

### My Quotes
- List of saved quotes
- Each shows: quote text, book title, page number
- Delete action
- Click book title → Book Page

---

## Account Settings (Sub-page or Modal)

- Display name
- Avatar upload (post-MVP, use initials for MVP)
- Email (read-only)
- Change password
- Sign out
- Delete account (with confirmation)

---

## Auth Requirement

- **Entire page is protected** — redirect to login if unauthenticated
- Middleware checks session cookie on route `/profile`

---

## Route

```
app/profile/page.tsx → Profile Page (/profile)
```

---

## Component Dependencies

- `ProfileHeader` — [[Components]]
- `TabGroup` — [[Components]]
- `BookCard` — [[Components]]
- `ReviewCard` — [[Components]]
- `QuoteCard` — [[Components]]

---

## Related Docs

- [[Auth Flow]] — How authentication works
- [[Book Page]] — Where saves/reviews originate
- [[Database Schema]] — User, SavedBook, Review, Quote models
- [[API Routes]] — Profile data endpoints

---

*Last updated: 2026-06-26*
