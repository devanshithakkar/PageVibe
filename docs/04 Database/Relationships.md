# Relationships

The Phase 2 Prisma schema uses explicit relations and junction models so future
queries stay predictable.

## Book and Author

- `Book` and `Author` are many-to-many through `BookAuthor`.
- `BookAuthor` has a composite primary key on `bookId` and `authorId`.
- `BookAuthor.sortOrder` preserves author display order.

## Book Recommendations

- `Book` has many `VibeProfile` records.
- `Book` and `Song` are connected through `BookSongMatch`.
- `BookSongMatch` prevents duplicate song matches per book with
  `@@unique([bookId, songId])`.
- `Book` and `ScreenTitle` are connected through `BookScreenMatch`.
- `BookScreenMatch.matchType` separates `ADAPTATION` from `SAME_VIBE`.

## Reviews and Quotes

- `Review` belongs to a `User`.
- `Review` can target either a `Book` or a `ScreenTitle`, identified by
  `ReviewTargetType`.
- `Quote` belongs to a `User` and a `Book`.
- `Quote.status` supports moderation with `PENDING`, `APPROVED`, and
  `REJECTED`.

## Saved Items

- `SavedBook` connects `User` and `Book`.
- `SavedSong` connects `User` and `Song`.
- `SavedScreen` connects `User` and `ScreenTitle`.
- Each saved-item model has a composite unique constraint to prevent duplicate
  saves by the same user.

## Reports

- `Report` optionally belongs to a reporting `User`.
- `Report.targetType` and `Report.targetId` support reports against users,
  books, reviews, quotes, songs, and screen titles.
- Report targets are indexed for moderation lookup.

## Related Notes

- [[Database Schema]]
- [[Prisma Models]]
- [[API Routes]]
