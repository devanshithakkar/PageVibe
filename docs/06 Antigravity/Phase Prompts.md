# 🔢 Phase Prompts

## Overview

The full build sequence for PageVibe, broken into ordered phases. Each phase builds on the previous one. Execute them in order.

---

## Phase 1: Foundation

> **Goal**: Set up project infrastructure, database, and auth

### 1.1 — Project Setup
```
Set up the Next.js project with:
- TypeScript, Tailwind CSS, ESLint (already done)
- Install and configure shadcn/ui
- Install Prisma and initialize schema
- Install Supabase client packages (@supabase/supabase-js, @supabase/ssr)
- Install OpenAI SDK
- Create .env.local template with all required env vars
- Set up import aliases (@/components, @/lib, @/types)
```

### 1.2 — Database Schema
```
Create the Prisma schema based on docs/04 Database/Prisma Models.md:
- Profile, BookCache, VibeProfile, SongRec, ScreenMatch, Review, Quote, SavedBook
- Run prisma generate
- Create initial migration
Reference: docs/04 Database/Database Schema.md
```

### 1.3 — Supabase Auth
```
Set up Supabase authentication:
- Create supabase client (browser) at src/lib/supabase/client.ts
- Create supabase client (server) at src/lib/supabase/server.ts
- Create middleware for session refresh at src/middleware.ts
- Create auth callback route at app/api/auth/callback/route.ts
- Create AuthModal component with email + Google OAuth
Reference: docs/03 Backend/Auth Flow.md
```

### 1.4 — Design System
```
Configure the design system:
- Set up Tailwind config with PageVibe color tokens from docs/02 Frontend/Design System.md
- Configure dark mode as default
- Add Inter font from Google Fonts
- Install and configure base shadcn/ui components (Button, Card, Input, Dialog, Tabs, Badge, Skeleton, Toast)
```

---

## Phase 2: Core Layout & Navigation

> **Goal**: Build the shell of the app

### 2.1 — Layout Components
```
Create layout components:
- Navbar with logo, search bar, auth button/user menu
- Footer with links
- PageContainer for consistent max-width layout
- Root layout (app/layout.tsx) with Navbar + Footer
Reference: docs/02 Frontend/Components.md
```

### 2.2 — Home Page
```
Build the home page (app/page.tsx):
- Hero section with headline, subtext, and search bar
- "How It Works" 3-step explainer
- Trending books section (placeholder data for now)
- Featured vibes section with clickable tags
Reference: docs/02 Frontend/Home Page.md
```

---

## Phase 3: Book Search

> **Goal**: Connect to Google Books API and display search results

### 3.1 — Google Books Service
```
Create Google Books API service:
- src/lib/api/google-books.ts
- searchBooks(query, page) function
- getBookById(googleBooksId) function
- Type definitions for Google Books responses
Reference: docs/03 Backend/External APIs.md
```

### 3.2 — Search API Route
```
Create search API route:
- app/api/books/search/route.ts — proxy to Google Books
- app/api/books/[id]/route.ts — get book details
Reference: docs/03 Backend/API Routes.md
```

### 3.3 — Search Page
```
Build search page (app/search/page.tsx):
- Search bar pre-filled with query
- Results grid with BookCard components
- Loading skeletons
- Empty state
Reference: docs/02 Frontend/Search Page.md
```

---

## Phase 4: Book Page & AI Content

> **Goal**: Build the book detail page with AI-generated content

### 4.1 — Book Page Layout
```
Build book page (app/book/[id]/page.tsx):
- Book header with cover, title, author, metadata
- Section layout for vibe, songs, screens, reviews, quotes
- Use server components for initial book data
Reference: docs/02 Frontend/Book Page.md
```

### 4.2 — AI Vibe Generation
```
Implement vibe profile generation:
- src/lib/api/openai.ts — OpenAI client wrapper
- app/api/books/[id]/vibe/route.ts — generate/cache vibe
- VibeProfileCard component
- Implement cache-aside pattern (check DB → generate → store)
Reference: docs/05 AI/Vibe Prompt.md, docs/05 AI/AI Pipeline.md
```

### 4.3 — Song Recommendations
```
Implement song recommendations:
- src/lib/api/spotify.ts — Spotify client (auth + search)
- app/api/books/[id]/songs/route.ts — generate/cache songs
- SongCard component with Spotify embed
Reference: docs/05 AI/Song Prompt.md
```

### 4.4 — Screen Matches
```
Implement screen matching:
- src/lib/api/tmdb.ts — TMDB client (search)
- app/api/books/[id]/screens/route.ts — generate/cache matches
- ScreenMatchCard + AdaptationCard components
Reference: docs/05 AI/Screen Match Prompt.md
```

---

## Phase 5: User Features

> **Goal**: Add reviews, quotes, and saved books

### 5.1 — Reviews
```
Implement review system:
- app/api/reviews/route.ts — CRUD endpoints
- ReviewForm component
- ReviewCard component
- Display reviews on Book Page
Reference: docs/03 Backend/API Routes.md
```

### 5.2 — Quotes
```
Implement quote saving:
- app/api/quotes/route.ts — CRUD endpoints
- QuoteForm + QuoteCard components
- Display quotes on Book Page
```

### 5.3 — Saved Books
```
Implement save/unsave:
- app/api/saved/route.ts — save/unsave endpoints
- Save button on Book Page
- Display saved books on Profile Page
```

### 5.4 — Profile Page
```
Build profile page (app/profile/page.tsx):
- Profile header with user info
- Tabs: Saved Books, My Reviews, My Quotes
- Auth guard (redirect if not logged in)
Reference: docs/02 Frontend/Profile Page.md
```

---

## Phase 6: Polish & Launch

> **Goal**: Final polish, testing, and deployment

### 6.1 — Error Handling & Loading States
```
Add comprehensive error handling:
- Error boundaries for each section
- Loading skeletons throughout
- Toast notifications for actions
- Retry buttons on failed AI generation
```

### 6.2 — SEO & Metadata
```
Add SEO:
- Dynamic metadata for book pages
- Open Graph images
- Sitemap generation
- robots.txt
```

### 6.3 — Testing & Deployment
```
Prepare for launch:
- Follow docs/08 Launch/Testing Checklist.md
- Follow docs/08 Launch/Security Checklist.md
- Follow docs/08 Launch/Deployment Checklist.md
- Deploy to Vercel
```

---

## Related Docs

- [[Master Build Prompt]] — Full project context
- [[Agent Rules]] — Coding standards
- [[Bug Fix Prompts]] — Debugging templates
- [[Feature Roadmap]] — What comes after these phases

---

*Last updated: 2026-06-26*
