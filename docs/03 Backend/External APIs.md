# 🌐 External APIs

## Overview

PageVibe integrates with four external APIs. All calls are proxied through the Next.js backend to protect API keys.

---

## Google Books API

**Purpose**: Book search and metadata

| Detail | Value |
|--------|-------|
| Base URL | `https://www.googleapis.com/books/v1` |
| Auth | API Key |
| Rate Limit | 1,000 req/day (free tier) |
| Docs | [developers.google.com/books](https://developers.google.com/books) |

### Endpoints Used

| Endpoint | Usage |
|----------|-------|
| `GET /volumes?q={query}` | Search books by title, author, ISBN |
| `GET /volumes/{volumeId}` | Get book details by Google Books ID |

### Key Response Fields

```
volumeInfo.title
volumeInfo.authors[]
volumeInfo.description
volumeInfo.publishedDate
volumeInfo.pageCount
volumeInfo.categories[]
volumeInfo.imageLinks.thumbnail
volumeInfo.publisher
volumeInfo.industryIdentifiers[] (ISBN)
```

### Notes
- Thumbnail URLs need `https:` prefix (returned as `http:`)
- Not all books have descriptions or high-res covers
- Categories can help determine format (manga, comics, fiction)
- Paginate with `startIndex` and `maxResults` (max 40)

---

## OpenAI API

**Purpose**: AI vibe generation, song recommendations, screen matching

| Detail | Value |
|--------|-------|
| Base URL | `https://api.openai.com/v1` |
| Auth | Bearer token |
| Model | `gpt-4o` (or latest) |
| Rate Limit | Depends on tier |
| Docs | [platform.openai.com/docs](https://platform.openai.com/docs) |

### Endpoints Used

| Endpoint | Usage |
|----------|-------|
| `POST /chat/completions` | All AI generation tasks |

### Usage Pattern

1. **Vibe Profile**: Send book title + description → receive structured vibe JSON
2. **Song Recs**: Send book vibe profile → receive song title/artist list
3. **Screen Matches**: Send book vibe profile → receive movie/series title list

All prompts use structured output (JSON mode) for reliable parsing. See:
- [[Vibe Prompt]]
- [[Song Prompt]]
- [[Screen Match Prompt]]

### Cost Estimation

| Task | Input Tokens | Output Tokens | Est. Cost |
|------|-------------|---------------|-----------|
| Vibe profile | ~500 | ~300 | ~$0.005 |
| Song recs | ~400 | ~200 | ~$0.003 |
| Screen matches | ~400 | ~200 | ~$0.003 |
| **Total per book** | | | **~$0.011** |

---

## Spotify API

**Purpose**: Song metadata and embed URLs for recommendations

| Detail | Value |
|--------|-------|
| Base URL | `https://api.spotify.com/v1` |
| Auth | Client Credentials (OAuth 2.0) |
| Rate Limit | ~180 req/min |
| Docs | [developer.spotify.com/documentation/web-api](https://developer.spotify.com/documentation/web-api) |

### Endpoints Used

| Endpoint | Usage |
|----------|-------|
| `POST /api/token` | Get access token (client credentials) |
| `GET /search?q={query}&type=track` | Search for songs by title + artist |
| `GET /tracks/{id}` | Get track details |

### Key Response Fields

```
tracks.items[].id
tracks.items[].name
tracks.items[].artists[].name
tracks.items[].album.images[].url
tracks.items[].external_urls.spotify
tracks.items[].preview_url (30-sec preview)
```

### Embed URL Pattern

```
https://open.spotify.com/embed/track/{trackId}?theme=0
```

### Notes
- `preview_url` may be null for some tracks
- Use embed iframe as fallback for full playback
- Token expires every 3600 seconds; cache and refresh

---

## TMDB API

**Purpose**: Movie/series metadata, posters, and adaptation lookup

| Detail | Value |
|--------|-------|
| Base URL | `https://api.themoviedb.org/3` |
| Auth | Bearer token or API key |
| Rate Limit | ~40 req/10s |
| Docs | [developer.themoviedb.org](https://developer.themoviedb.org/docs) |

### Endpoints Used

| Endpoint | Usage |
|----------|-------|
| `GET /search/multi?query={title}` | Search movies + TV shows |
| `GET /movie/{id}` | Get movie details |
| `GET /tv/{id}` | Get TV show details |

### Key Response Fields

```
results[].id
results[].title (movie) / name (tv)
results[].media_type
results[].poster_path
results[].overview
results[].release_date / first_air_date
results[].vote_average
```

### Image URL Pattern

```
https://image.tmdb.org/t/p/w500{poster_path}
```

### Notes
- Use `search/multi` to get both movies and TV in one call
- Poster sizes: `w92`, `w154`, `w185`, `w342`, `w500`, `w780`, `original`
- For confirmed adaptations: search by book title, verify with keywords/genre

---

## API Key Management

All keys stored in environment variables (see [[Backend Architecture]]):
- Never exposed to client-side code
- Stored in Vercel environment variables for production
- Local development uses `.env.local`

---

## Related Docs

- [[Backend Architecture]] — How APIs are called from the backend
- [[API Routes]] — Endpoints that proxy these APIs
- [[AI Pipeline]] — OpenAI integration flow
- [[Song Prompt]] — How Spotify search queries are generated
- [[Screen Match Prompt]] — How TMDB search queries are generated

---

*Last updated: 2026-06-26*
