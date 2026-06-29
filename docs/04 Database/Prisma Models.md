# Prisma Models

Phase 2 defines the Prisma schema for Supabase Postgres. No migration has been
applied yet.

## Content Models

- `Book`: normalized book record with `BookSource`, `BookType`, title metadata,
  cover data, ratings, and external source ID.
- `Author`: normalized creator record.
- `BookAuthor`: explicit many-to-many join for books and authors.

## Recommendation Models

- `VibeProfile`: AI/curated/user/external vibe summary for a book.
- `Song`: normalized song metadata with a legacy provider-ID storage field.
- `BookSongMatch`: reasoned song match for a book.
- `ScreenTitle`: movie, series, or anime title metadata.
- `BookScreenMatch`: adaptation or same-vibe screen match for a book.

## User Content Models

- `User`: future Supabase-auth-compatible profile record.
- `Review`: user review for either a book or screen title.
- `Quote`: user-submitted book quote with moderation status.
- `SavedBook`, `SavedSong`, `SavedScreen`: saved-item joins.
- `Report`: moderation report against supported target types.

## Modeling Rules

- UUID primary keys are used for Supabase compatibility.
- External provider identifiers are explicit.
- Generated AI content is separated from source metadata.
- Composite unique constraints prevent duplicate matches and saved items.
- Generated Prisma client output lives in `lib/generated/prisma` and is ignored
  by Git.

## Related Notes

- [[Database Schema]]
- [[Relationships]]
- [[Supabase Setup]]
