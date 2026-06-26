# 🧩 Components

## Overview

PageVibe uses shadcn/ui as the component foundation, extended with custom components for domain-specific UI.

---

## Component Library (shadcn/ui)

### Already Available via shadcn/ui
- `Button` — Primary, secondary, ghost, outline variants
- `Input` — Text inputs, search inputs
- `Card` — Container with header, content, footer
- `Dialog` — Modal dialogs for auth, confirmations
- `Tabs` — Tab navigation for profile page
- `Avatar` — User avatars
- `Badge` — Status and format badges
- `Skeleton` — Loading placeholders
- `Toast` — Notification toasts
- `DropdownMenu` — User menu, sort options
- `Separator` — Visual dividers
- `ScrollArea` — Custom scrollbars

---

## Custom Components

### Navigation

| Component | Props | Description |
|-----------|-------|-------------|
| `Navbar` | — | Top navigation bar with logo, search, auth |
| `SearchBar` | `defaultValue?`, `onSearch` | Search input with debounce and autocomplete |
| `Footer` | — | Site footer with links |

### Book Display

| Component | Props | Description |
|-----------|-------|-------------|
| `BookCard` | `book: BookResult` | Card for search results and saved books grid |
| `BookHeader` | `book: BookDetail` | Hero section on Book Page with cover + metadata |
| `FormatBadge` | `format: BookFormat` | Colored badge for Novel, Manga, Light Novel, etc. |

### Vibe Content

| Component | Props | Description |
|-----------|-------|-------------|
| `VibeProfileCard` | `vibe: VibeProfile` | Full vibe profile display with mood, pacing, themes |
| `VibeTag` | `tag: string, color?: string` | Individual vibe/mood tag pill |
| `SongCard` | `song: SongRec` | Song recommendation with Spotify embed |
| `ScreenMatchCard` | `match: ScreenMatch` | Movie/series card with TMDB poster |
| `AdaptationCard` | `adaptation: Adaptation` | Confirmed adaptation card |

### User Content

| Component | Props | Description |
|-----------|-------|-------------|
| `ReviewForm` | `bookId, onSubmit` | Form to write/edit a review |
| `ReviewCard` | `review: Review` | Displayed review with rating and text |
| `QuoteForm` | `bookId, onSubmit` | Form to submit a favorite quote |
| `QuoteCard` | `quote: Quote` | Displayed quote block |
| `ProfileHeader` | `user: User` | User profile header with avatar and info |

### Layout

| Component | Props | Description |
|-----------|-------|-------------|
| `PageContainer` | `children` | Max-width centered layout wrapper |
| `SectionHeader` | `title, icon?, description?` | Section title with optional icon |
| `EmptyState` | `icon, title, description` | Empty state placeholder |
| `LoadingSection` | `lines?` | Skeleton loading for a page section |

### Auth

| Component | Props | Description |
|-----------|-------|-------------|
| `AuthModal` | `mode: 'login' | 'signup'` | Auth dialog with email + Google OAuth |
| `AuthGuard` | `children` | Wrapper that redirects unauthenticated users |

---

## Component File Structure

```
src/
  components/
    ui/              ← shadcn/ui components (auto-generated)
    layout/
      Navbar.tsx
      Footer.tsx
      PageContainer.tsx
      SectionHeader.tsx
    book/
      BookCard.tsx
      BookHeader.tsx
      FormatBadge.tsx
    vibe/
      VibeProfileCard.tsx
      VibeTag.tsx
      SongCard.tsx
      ScreenMatchCard.tsx
      AdaptationCard.tsx
    user/
      ReviewForm.tsx
      ReviewCard.tsx
      QuoteForm.tsx
      QuoteCard.tsx
      ProfileHeader.tsx
    auth/
      AuthModal.tsx
      AuthGuard.tsx
    shared/
      EmptyState.tsx
      LoadingSection.tsx
      SearchBar.tsx
```

---

## Related Docs

- [[Design System]] — Visual tokens and styles
- [[Home Page]] · [[Search Page]] · [[Book Page]] · [[Profile Page]] — Component usage per page

---

*Last updated: 2026-06-26*
