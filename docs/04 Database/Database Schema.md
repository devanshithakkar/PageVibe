# 🗄️ Database Schema

## Overview

PageVibe uses Supabase Postgres as the primary database, managed via Prisma ORM. The schema supports user profiles, cached AI content, reviews, quotes, and saved books.

---

## Entity Relationship Diagram

```mermaid
erDiagram
    PROFILE ||--o{ SAVED_BOOK : saves
    PROFILE ||--o{ REVIEW : writes
    PROFILE ||--o{ QUOTE : saves
    BOOK_CACHE ||--o| VIBE_PROFILE : has
    BOOK_CACHE ||--o{ SONG_REC : has
    BOOK_CACHE ||--o{ SCREEN_MATCH : has
    BOOK_CACHE ||--o{ REVIEW : about
    BOOK_CACHE ||--o{ QUOTE : from
    SAVED_BOOK }o--|| BOOK_CACHE : references

    PROFILE {
        uuid id PK
        string display_name
        string email
        string avatar_url
        timestamp created_at
        timestamp updated_at
    }

    BOOK_CACHE {
        string google_books_id PK
        string title
        string[] authors
        string cover_url
        string description
        string format
        string published_date
        int page_count
        string publisher
        timestamp fetched_at
        timestamp updated_at
    }

    VIBE_PROFILE {
        uuid id PK
        string google_books_id FK
        string[] mood
        string pacing
        string atmosphere
        string[] themes
        string[] vibe_tags
        string one_liner
        int intensity
        timestamp generated_at
    }

    SONG_REC {
        uuid id PK
        string google_books_id FK
        string title
        string artist
        string album
        string spotify_track_id
        string spotify_url
        string album_art_url
        int position
        timestamp generated_at
    }

    SCREEN_MATCH {
        uuid id PK
        string google_books_id FK
        string title
        string media_type
        int tmdb_id
        string poster_url
        string overview
        float vote_average
        string release_date
        boolean is_adaptation
        int position
        timestamp generated_at
    }

    REVIEW {
        uuid id PK
        uuid user_id FK
        string google_books_id FK
        int rating
        string text
        timestamp created_at
        timestamp updated_at
    }

    QUOTE {
        uuid id PK
        uuid user_id FK
        string google_books_id FK
        string text
        int page_number
        timestamp created_at
    }

    SAVED_BOOK {
        uuid id PK
        uuid user_id FK
        string google_books_id FK
        timestamp saved_at
    }
```

---

## Tables Summary

| Table | Purpose | Rows (Est. Year 1) |
|-------|---------|-------------------|
| `profiles` | User profiles (synced from Supabase Auth) | 1K–10K |
| `book_cache` | Cached book metadata from Google Books | 5K–50K |
| `vibe_profiles` | AI-generated vibe data per book | 5K–50K |
| `song_recs` | AI-generated song recommendations | 25K–250K |
| `screen_matches` | AI-generated movie/series matches | 25K–250K |
| `reviews` | User-written book reviews | 2K–20K |
| `quotes` | User-saved favorite quotes | 3K–30K |
| `saved_books` | User's saved book collection | 5K–50K |

---

## Indexes

| Table | Column(s) | Type |
|-------|----------|------|
| `book_cache` | `google_books_id` | Primary (unique) |
| `vibe_profiles` | `google_books_id` | Unique |
| `song_recs` | `google_books_id` | Index |
| `screen_matches` | `google_books_id` | Index |
| `reviews` | `google_books_id` | Index |
| `reviews` | `user_id` | Index |
| `reviews` | `(user_id, google_books_id)` | Unique |
| `quotes` | `google_books_id` | Index |
| `quotes` | `user_id` | Index |
| `saved_books` | `(user_id, google_books_id)` | Unique |

---

## Row-Level Security (RLS)

| Table | SELECT | INSERT | UPDATE | DELETE |
|-------|--------|--------|--------|--------|
| `profiles` | Own only | Auto (trigger) | Own only | Own only |
| `book_cache` | Public | Service role | Service role | Service role |
| `vibe_profiles` | Public | Service role | Service role | Service role |
| `song_recs` | Public | Service role | Service role | Service role |
| `screen_matches` | Public | Service role | Service role | Service role |
| `reviews` | Public | Authenticated | Own only | Own only |
| `quotes` | Public | Authenticated | — | Own only |
| `saved_books` | Own only | Authenticated | — | Own only |

---

## Related Docs

- [[Prisma Models]] — Prisma schema definitions
- [[Relationships]] — Detailed relationship explanations
- [[Supabase Setup]] — Supabase project configuration
- [[Backend Architecture]] — How the database fits in the system

---

*Last updated: 2026-06-26*
