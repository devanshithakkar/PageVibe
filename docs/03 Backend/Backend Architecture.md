# ⚙️ Backend Architecture

## Overview

PageVibe uses Next.js App Router for the backend, with API Route Handlers for REST endpoints. The backend orchestrates between external APIs (Google Books, OpenAI, Spotify, TMDB) and the Supabase Postgres database.

---

## Architecture Diagram

```mermaid
graph TB
  subgraph Client
    A[Next.js Frontend]
  end

  subgraph "Next.js Backend (Vercel)"
    B[API Route Handlers]
    C[Server Components]
    D[Middleware - Auth]
  end

  subgraph "External APIs"
    E[Google Books API]
    F[OpenAI API]
    G[Spotify API]
    H[TMDB API]
  end

  subgraph "Supabase"
    I[Supabase Auth]
    J[Supabase Postgres]
  end

  A --> B
  A --> C
  A --> D
  B --> E
  B --> F
  B --> G
  B --> H
  B --> J
  C --> J
  D --> I
  B --> I
```

---

## Key Patterns

### API Route Handlers

All API routes live under `app/api/`. They follow REST conventions:

```
app/api/
  books/
    search/route.ts        GET  — Search books
    [id]/route.ts          GET  — Get book details
    [id]/vibe/route.ts     GET  — Get/generate vibe profile
    [id]/songs/route.ts    GET  — Get/generate song recs
    [id]/screens/route.ts  GET  — Get/generate screen matches
  reviews/
    route.ts               GET, POST — List/create reviews
    [id]/route.ts          PUT, DELETE — Update/delete review
  quotes/
    route.ts               GET, POST — List/create quotes
    [id]/route.ts          DELETE — Delete quote
  saved/
    route.ts               GET, POST — List/save books
    [id]/route.ts          DELETE — Unsave book
  auth/
    callback/route.ts      GET  — OAuth callback
```

### Server Components

Server components are used for:
- Book page initial data (SSR)
- Profile page data loading
- Home page trending books

### Middleware

- Auth session validation on protected routes (`/profile`, `/api/reviews`, etc.)
- Rate limiting on AI generation endpoints
- Request logging

---

## Data Flow Patterns

### AI Content Generation (Cache-Aside)

```mermaid
sequenceDiagram
  participant Client
  participant API as API Route
  participant DB as Supabase
  participant AI as OpenAI

  Client->>API: GET /api/books/{id}/vibe
  API->>DB: Check cache
  alt Cache Hit
    DB-->>API: Return cached vibe
    API-->>Client: 200 OK (cached)
  else Cache Miss
    API->>AI: Generate vibe profile
    AI-->>API: Vibe data
    API->>DB: Store in cache
    API-->>Client: 200 OK (generated)
  end
```

### External API Proxy

All external API calls are proxied through the backend to:
1. Keep API keys server-side
2. Transform responses to our schema
3. Add caching layer
4. Handle rate limiting

---

## Error Handling

| Status | Usage |
|--------|-------|
| 200 | Successful response |
| 201 | Resource created (review, quote, save) |
| 400 | Invalid request parameters |
| 401 | Not authenticated |
| 403 | Not authorized (wrong user) |
| 404 | Resource not found |
| 429 | Rate limit exceeded |
| 500 | Internal server error |

Standard error response format:
```json
{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many AI generation requests. Please try again later."
  }
}
```

---

## Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# OpenAI
OPENAI_API_KEY=

# Google Books
GOOGLE_BOOKS_API_KEY=

# Spotify
SPOTIFY_CLIENT_ID=
SPOTIFY_CLIENT_SECRET=

# TMDB
TMDB_API_KEY=
TMDB_ACCESS_TOKEN=
```

---

## Related Docs

- [[API Routes]] — Detailed endpoint specifications
- [[Auth Flow]] — Authentication implementation
- [[External APIs]] — Third-party API details
- [[AI Pipeline]] — AI generation flow
- [[Database Schema]] — Data persistence layer

---

*Last updated: 2026-06-26*
