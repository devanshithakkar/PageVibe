# 🔄 User Flow

## Primary Flow: Search → Discover → Save

```mermaid
flowchart TD
  A[Landing Page] --> B{Logged In?}
  B -->|No| C[Browse as Guest]
  B -->|Yes| D[Personalized Home]
  C --> E[Search Books]
  D --> E
  E --> F[Search Results Grid]
  F --> G[Click Book]
  G --> H[Book Detail Page]
  H --> I[View Vibe Profile]
  H --> J[View Song Recs]
  H --> K[View Screen Matches]
  H --> L{Logged In?}
  L -->|No| M[Prompt Login]
  L -->|Yes| N[Save / Review / Quote]
  M --> O[Auth Flow]
  O --> N
  N --> P[Profile Page]
```

---

## Flow Details

### 1. Landing / Home

- **Guest**: Hero section, trending books, featured vibes, CTA to search
- **Authenticated**: Same + "Continue exploring" based on saved books

### 2. Search

- User types in search bar → debounced API call to Google Books
- Results displayed as responsive card grid
- Each card shows: cover, title, author, format badge (manga, novel, etc.)
- Click card → navigate to Book Page

### 3. Book Page

The core experience. Sections load in this order:

| Section | Source | Load Strategy |
|---------|--------|--------------|
| Book Details | Google Books API | SSR / cached |
| Author Info | Google Books API | SSR / cached |
| Vibe Profile | OpenAI (cached in DB) | On-demand, then cached |
| Song Recs | OpenAI + Spotify | On-demand, then cached |
| Screen Matches | OpenAI + TMDB | On-demand, then cached |
| Confirmed Adaptations | TMDB search | On-demand, then cached |
| User Reviews | Supabase | Client-side fetch |
| Favorite Quotes | Supabase | Client-side fetch |

### 4. Interaction (Authenticated Only)

- **Save Book**: Add to profile collection
- **Write Review**: Text + optional star rating
- **Save Quote**: Text excerpt with optional page number
- **Unsave**: Remove from collection

### 5. Profile Page

- Saved books grid
- My reviews list
- My quotes list
- Account settings

---

## Auth Flow

```mermaid
flowchart LR
  A[Click "Sign In"] --> B[Auth Modal]
  B --> C[Email + Password]
  B --> D[Google OAuth]
  C --> E[Supabase Auth]
  D --> E
  E --> F[Session Created]
  F --> G[Redirect to Previous Page]
```

---

## Error States

| Scenario | Handling |
|----------|---------|
| Book not found | "No results" message + search suggestions |
| AI generation fails | Fallback to basic book info, retry button |
| API rate limit hit | Queue request, show loading state |
| Auth session expired | Silent refresh, or redirect to login |
| Network error | Toast notification + retry option |

---

## Related Docs

- [[Product Vision]] — The "why" behind these flows
- [[MVP Scope]] — Which flows are in v1
- [[Home Page]] · [[Search Page]] · [[Book Page]] · [[Profile Page]] — Page specs
- [[Auth Flow]] — Technical auth implementation

---

*Last updated: 2026-06-26*
