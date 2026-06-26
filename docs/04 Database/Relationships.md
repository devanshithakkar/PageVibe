# 🔗 Relationships

## Overview

This document details the relationships between database entities, their cardinality, and cascade behavior.

---

## Relationship Map

```mermaid
graph LR
  P[Profile] -->|1:N| R[Review]
  P -->|1:N| Q[Quote]
  P -->|1:N| SB[SavedBook]
  BC[BookCache] -->|1:1| VP[VibeProfile]
  BC -->|1:N| SR[SongRec]
  BC -->|1:N| SM[ScreenMatch]
  BC -->|1:N| R
  BC -->|1:N| Q
  BC -->|1:N| SB
```

---

## Detailed Relationships

### Profile → Reviews (One-to-Many)

- A user can write many reviews
- Each review belongs to exactly one user
- **Constraint**: A user can only review a book once (`@@unique([userId, googleBooksId])`)
- **Cascade**: Deleting a profile deletes all their reviews

### Profile → Quotes (One-to-Many)

- A user can save many quotes
- Each quote belongs to exactly one user
- **No uniqueness constraint** (a user can save multiple quotes from the same book)
- **Cascade**: Deleting a profile deletes all their quotes

### Profile → SavedBooks (One-to-Many)

- A user can save many books
- Each save record belongs to exactly one user
- **Constraint**: A user can only save a book once (`@@unique([userId, googleBooksId])`)
- **Cascade**: Deleting a profile deletes all their saves

### BookCache → VibeProfile (One-to-One)

- Each book has at most one vibe profile
- The vibe profile is generated on first request, then cached
- **Constraint**: `googleBooksId` is unique on `vibe_profiles`
- **Cascade**: Deleting a book cache deletes its vibe profile

### BookCache → SongRecs (One-to-Many)

- Each book can have multiple song recommendations (typically 3–5)
- Songs are ordered by `position` field
- **Cascade**: Deleting a book cache deletes all song recs

### BookCache → ScreenMatches (One-to-Many)

- Each book can have multiple screen matches
- Matches include both confirmed adaptations (`isAdaptation: true`) and vibe-matched media
- Ordered by `position` field
- **Cascade**: Deleting a book cache deletes all screen matches

### BookCache → Reviews (One-to-Many)

- A book can have many reviews from different users
- Reviews are linked by `googleBooksId` (not a foreign key to Google Books, but to our cache)
- **Cascade**: Deleting a book cache deletes all reviews for that book

### BookCache → Quotes (One-to-Many)

- A book can have many quotes from different users
- **Cascade**: Deleting a book cache deletes all quotes for that book

---

## Foreign Key Strategy

All foreign keys use `onDelete: Cascade` because:
1. If a user deletes their account, their content should be removed
2. If a book cache entry is purged, associated AI content should go with it
3. This prevents orphaned records

---

## Unique Constraints

| Table | Columns | Purpose |
|-------|---------|---------|
| `reviews` | `(user_id, google_books_id)` | One review per user per book |
| `saved_books` | `(user_id, google_books_id)` | One save per user per book |
| `vibe_profiles` | `google_books_id` | One vibe profile per book |

---

## Query Patterns

### Get book with all AI content
```typescript
const book = await prisma.bookCache.findUnique({
  where: { googleBooksId: id },
  include: {
    vibeProfile: true,
    songRecs: { orderBy: { position: 'asc' } },
    screenMatches: { orderBy: { position: 'asc' } },
  },
});
```

### Get user profile with stats
```typescript
const profile = await prisma.profile.findUnique({
  where: { id: userId },
  include: {
    _count: {
      select: {
        reviews: true,
        quotes: true,
        savedBooks: true,
      },
    },
  },
});
```

---

## Related Docs

- [[Database Schema]] — ERD and table overview
- [[Prisma Models]] — Full Prisma schema
- [[Supabase Setup]] — Database configuration

---

*Last updated: 2026-06-26*
