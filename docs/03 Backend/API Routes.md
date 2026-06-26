# 🛤️ API Routes

## Overview

All API routes are implemented as Next.js Route Handlers under `app/api/`. They follow REST conventions with consistent error handling and response formats.

---

## Endpoints

### Books

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/books/search?q={query}&page={n}` | No | Search books via Google Books API |
| `GET` | `/api/books/{googleBooksId}` | No | Get book details from Google Books |
| `GET` | `/api/books/{googleBooksId}/vibe` | No | Get or generate AI vibe profile |
| `GET` | `/api/books/{googleBooksId}/songs` | No | Get or generate song recommendations |
| `GET` | `/api/books/{googleBooksId}/screens` | No | Get or generate screen matches |

#### `GET /api/books/search`

**Query Params**: `q` (required), `page` (default: 1), `maxResults` (default: 20)

**Response**:
```json
{
  "books": [
    {
      "googleBooksId": "abc123",
      "title": "Dune",
      "authors": ["Frank Herbert"],
      "coverUrl": "https://...",
      "publishedDate": "1965",
      "format": "novel",
      "description": "..."
    }
  ],
  "totalItems": 142,
  "page": 1
}
```

#### `GET /api/books/{id}/vibe`

**Response**:
```json
{
  "vibe": {
    "mood": ["Melancholic", "Hopeful"],
    "pacing": "Slow burn with explosive climax",
    "atmosphere": "Desert wasteland, political intrigue",
    "themes": ["Power", "Ecology", "Religion", "Destiny"],
    "vibeTags": ["🏜️", "⚔️", "🪱", "👑"],
    "oneLiner": "A sprawling desert epic where ecology is power and prophecy is a weapon",
    "intensity": 8
  },
  "cached": true
}
```

---

### Reviews

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/reviews?bookId={id}` | No | List reviews for a book |
| `POST` | `/api/reviews` | Yes | Create a review |
| `PUT` | `/api/reviews/{id}` | Yes | Update own review |
| `DELETE` | `/api/reviews/{id}` | Yes | Delete own review |

#### `POST /api/reviews`

**Body**:
```json
{
  "googleBooksId": "abc123",
  "rating": 4,
  "text": "An absolute masterpiece of world-building..."
}
```

---

### Quotes

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/quotes?bookId={id}` | No | List quotes for a book |
| `POST` | `/api/quotes` | Yes | Save a quote |
| `DELETE` | `/api/quotes/{id}` | Yes | Delete own quote |

#### `POST /api/quotes`

**Body**:
```json
{
  "googleBooksId": "abc123",
  "text": "Fear is the mind-killer.",
  "pageNumber": 8
}
```

---

### Saved Books

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/saved` | Yes | List user's saved books |
| `POST` | `/api/saved` | Yes | Save a book |
| `DELETE` | `/api/saved/{googleBooksId}` | Yes | Unsave a book |

#### `POST /api/saved`

**Body**:
```json
{
  "googleBooksId": "abc123",
  "title": "Dune",
  "authors": ["Frank Herbert"],
  "coverUrl": "https://..."
}
```

---

### Auth

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/auth/callback` | No | OAuth callback handler |

---

## Response Format

### Success
```json
{
  "data": { ... },
  "cached": false
}
```

### Error
```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Book not found"
  }
}
```

---

## Rate Limiting

| Endpoint | Limit | Window |
|----------|-------|--------|
| `/api/books/search` | 30 req | per minute |
| `/api/books/{id}/vibe` | 10 req | per minute |
| `/api/books/{id}/songs` | 10 req | per minute |
| `/api/books/{id}/screens` | 10 req | per minute |
| `/api/reviews` (POST) | 5 req | per minute |
| `/api/quotes` (POST) | 10 req | per minute |

---

## Related Docs

- [[Backend Architecture]] — System overview
- [[Auth Flow]] — Authentication details
- [[External APIs]] — API-specific documentation
- [[AI Pipeline]] — How vibe/song/screen data is generated
- [[Database Schema]] — Data models for stored content

---

*Last updated: 2026-06-26*
