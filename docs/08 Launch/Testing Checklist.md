# 🧪 Testing Checklist

## Overview

Comprehensive testing checklist for PageVibe before production deployment.

---

## Unit & Integration Tests

### API Routes
- [ ] `GET /api/books/search` — returns book results
- [ ] `GET /api/books/search` — handles empty query
- [ ] `GET /api/books/search` — handles API errors gracefully
- [ ] `GET /api/books/[id]` — returns book details
- [ ] `GET /api/books/[id]` — handles invalid ID
- [ ] `GET /api/books/[id]/vibe` — generates vibe on cache miss
- [ ] `GET /api/books/[id]/vibe` — returns cached vibe on cache hit
- [ ] `GET /api/books/[id]/songs` — generates songs with Spotify enrichment
- [ ] `GET /api/books/[id]/screens` — generates matches with TMDB enrichment
- [ ] `POST /api/reviews` — creates review (authenticated)
- [ ] `POST /api/reviews` — rejects unauthenticated requests
- [ ] `POST /api/reviews` — validates input (rating 1-5, non-empty text)
- [ ] `PUT /api/reviews/[id]` — updates own review
- [ ] `PUT /api/reviews/[id]` — rejects update of other's review
- [ ] `DELETE /api/reviews/[id]` — deletes own review
- [ ] `POST /api/quotes` — creates quote (authenticated)
- [ ] `DELETE /api/quotes/[id]` — deletes own quote
- [ ] `POST /api/saved` — saves book (authenticated)
- [ ] `DELETE /api/saved/[id]` — unsaves book
- [ ] `POST /api/saved` — prevents duplicate saves

### AI Pipeline
- [ ] Vibe prompt returns valid JSON
- [ ] Song prompt returns valid JSON with 3-5 songs
- [ ] Screen match prompt returns valid JSON with 3-5 matches
- [ ] AI validation catches malformed responses
- [ ] AI retry logic works on invalid JSON
- [ ] Blocked content filter catches prohibited terms

---

## UI Testing

### Home Page
- [ ] Hero section renders with search bar
- [ ] Search bar navigates to /search on submit
- [ ] Trending books section displays cards
- [ ] Responsive layout: desktop, tablet, mobile

### Search Page
- [ ] Search results display in grid
- [ ] Loading skeletons show during fetch
- [ ] Empty state shows for no results
- [ ] BookCard click navigates to book page
- [ ] URL updates with query parameter

### Book Page
- [ ] Book header displays cover, title, author, metadata
- [ ] Vibe profile section loads (or shows loading state)
- [ ] Song recommendations display with embeds
- [ ] Screen matches display with posters
- [ ] Reviews section loads
- [ ] Quote section loads
- [ ] Save button works (authenticated users)
- [ ] Review form submits correctly
- [ ] Quote form submits correctly

### Profile Page
- [ ] Redirects to login if unauthenticated
- [ ] Displays user info
- [ ] Saved books tab shows book grid
- [ ] Reviews tab shows user's reviews
- [ ] Quotes tab shows user's quotes
- [ ] Edit/delete actions work on reviews

### Auth
- [ ] Sign up with email works
- [ ] Sign in with email works
- [ ] Google OAuth works
- [ ] Sign out works
- [ ] Session persists on page refresh
- [ ] Protected routes redirect correctly

---

## Cross-Browser Testing

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Mobile Chrome (Android)

---

## Accessibility Testing

- [ ] All interactive elements are keyboard accessible
- [ ] Focus indicators are visible
- [ ] Images have alt text
- [ ] Color contrast meets WCAG AA standards
- [ ] Screen reader announces page sections correctly
- [ ] Forms have proper labels and error messages

---

## Performance Testing

- [ ] Lighthouse Performance score > 90
- [ ] No layout shifts (CLS < 0.1)
- [ ] Images are optimized (next/image)
- [ ] Bundle size is reasonable (< 200KB first load)
- [ ] API responses < 500ms (cached data)
- [ ] AI generation < 10s (first-time generation)

---

## Related Docs

- [[Deployment Checklist]] — Deployment procedure
- [[Security Checklist]] — Security review
- [[Bugs]] — Bug tracking
- [[API Routes]] — Expected API behavior

---

*Last updated: 2026-06-26*
