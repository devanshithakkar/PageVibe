# Database Schema

PageVibe uses Supabase Postgres with Prisma ORM. The Phase 2 schema supports
books, authors, AI vibe profiles, song and screen matches, reviews, quotes,
saved items, and moderation reports.

## Implemented Models

- `User`
- `Author`
- `Book`
- `BookAuthor`
- `VibeProfile`
- `Song`
- `BookSongMatch`
- `ScreenTitle`
- `BookScreenMatch`
- `Review`
- `Quote`
- `SavedBook`
- `SavedSong`
- `SavedScreen`
- `Report`

## Implemented Enums

- `BookSource`
- `BookType`
- `MatchSource`
- `ScreenType`
- `ScreenMatchType`
- `ReviewTargetType`
- `QuoteStatus`
- `ReportTargetType`
- `ReportStatus`

## Key Constraints

- `Book` uses `@@unique([source, sourceId])` to avoid duplicate external books.
- `Book.normalizedTitle` supports local search matching before calling external
  providers.
- `Book.categories` and `Book.publishedDate` preserve normalized Google Books
  metadata.
- `BookSongMatch` uses `@@unique([bookId, songId])` to prevent duplicate
  book-song matches.
- `BookScreenMatch` uses `@@unique([bookId, screenTitleId, matchType])` so
  `ADAPTATION` and `SAME_VIBE` can be tracked separately.
- `SavedBook`, `SavedSong`, and `SavedScreen` use composite unique constraints
  to prevent duplicate saved items per user.
- `QuoteStatus` supports `PENDING`, `APPROVED`, and `REJECTED`.
- `Review` can target a book or a screen title through `ReviewTargetType` plus
  optional `bookId` and `screenTitleId` relations.

## Index Strategy

- Foreign keys are indexed where they support joins and feed/profile lookups.
- Composite indexes support common access patterns such as user activity,
  book quote moderation, and report targets.
- Title/type indexes support future search and filtering phases.

## Prisma Client

- The Prisma generator outputs to `lib/generated/prisma`.
- Generated files are ignored by Git.
- `lib/db.ts` exports a safe PrismaClient singleton for server-side use.

## Links

- Model details: [[Prisma Models]]
- Entity relationships: [[Relationships]]
- Supabase setup: [[Supabase Setup]]

## Rules

- Do not add migrations until the Supabase migration task begins.
- Do not implement auth, API routes, external API calls, or AI features in this
  schema-only phase.
- Keep external provider IDs explicit.
- Track whether recommendation data is factual, generated, curated, or
  user-created through source enums.
