# API Routes

API routes are introduced one phase at a time. Phase 10 adds saved items and
profile activity.

## Implemented Routes

### `GET /api/books/search?q=`

Searches for books by title or related query text.

- Validates `q` with Zod.
- Handles empty queries with a `400` response.
- Checks local database records first using `normalizedTitle`.
- Calls Google Books only when local results are not enough.
- Returns normalized book results.
- Handles Google Books/API failures with a clean error response.

### `POST /api/books`

Creates or reuses a normalized book record.

- Validates the normalized book payload with Zod.
- Prevents duplicate books through the Prisma `source/sourceId` unique
  constraint.
- Creates author rows and `BookAuthor` joins when needed.
- Returns the database book ID for redirecting to `/book/[id]`.

### `GET /api/books/[id]`

Fetches a stored database book by UUID.

- Validates the `id` route param with Zod.
- Returns stored book metadata and authors.
- Returns `404` when the book does not exist.

### `GET /api/books/[id]/vibe`

Returns the latest cached vibe profile for a stored database book.

- Validates the book ID with Zod.
- Returns `vibe: null` when no cached profile exists.
- Does not call Gemini.

### `POST /api/books/[id]/vibe`

Generates or reuses a structured AI vibe profile.

- Validates the book ID with Zod.
- Returns cached `VibeProfile` records without regeneration.
- Calls Gemini only when no cached profile exists.
- Uses structured JSON output and Zod validation.
- Saves the profile to the database before returning it.
- Fails gracefully when `GEMINI_API_KEY` is missing or book metadata is too weak.

### `GET /api/books/[id]/songs`

Returns cached song matches for a stored database book.

- Validates the book ID with Zod.
- Returns persisted `BookSongMatch` records with linked `Song` metadata.
- Does not call iTunes or Gemini.

### `POST /api/books/[id]/songs/generate`

Generates or reuses iTunes-backed song recommendations.

- Validates the book ID with Zod.
- Returns cached matches without regeneration.
- Requires a cached `VibeProfile`.
- Searches iTunes before any AI ranking.
- Deduplicates candidates by `providerTrackId`.
- Asks Gemini to rank only real iTunes candidates.
- Rejects any ranked song whose `providerTrackId` was not in the candidate list.
- Saves `Song` and `BookSongMatch` rows before returning them.

### `GET /api/books/[id]/screen`

Returns cached screen matches for a stored database book.

- Validates the book ID with Zod.
- Returns separate `adaptations` and `sameVibe` arrays.
- Does not call TMDB or Gemini.

### `POST /api/books/[id]/screen/generate`

Generates or reuses TMDB-backed movie and series matches.

- Validates the book ID with Zod.
- Returns cached matches without regeneration.
- Requires a cached `VibeProfile`.
- Searches TMDB before any AI classification.
- Deduplicates candidates by TMDB type and ID.
- Asks Gemini to classify only supplied TMDB candidates.
- Requires strong confidence before saving an `ADAPTATION` match.
- Saves `ScreenTitle` and `BookScreenMatch` rows before returning them.

### `GET /api/books/[id]/reviews`

Returns public reviews for a stored database book.

- Validates the book ID with Zod.
- Returns book-targeted reviews with display names.
- Includes spoiler flags so the UI can blur spoiler content.

### `POST /api/reviews`

Creates a review for a book or screen title.

- Requires a logged-in Supabase user.
- Validates request JSON with Zod.
- Requires `rating` from 1 to 5.
- Requires `body` from 10 to 3000 characters.
- Requires a boolean `spoiler` flag.
- Supports `BOOK` and `SCREEN_TITLE` targets.

### `GET /api/books/[id]/quotes`

Returns approved favorite quotes for a stored database book.

- Validates the book ID with Zod.
- Returns only `APPROVED` quotes.
- Includes spoiler flags so the UI can blur spoiler content.

### `POST /api/quotes`

Submits a favorite quote for moderation.

- Requires a logged-in Supabase user.
- Validates request JSON with Zod.
- Rejects quotes over 300 characters.
- Accepts optional `whyLiked`.
- Requires a boolean `spoiler` flag.
- Creates quotes with `PENDING` status.

### `POST /api/save/book`

Saves a book for the logged-in user.

- Requires a logged-in Supabase user.
- Validates `bookId` with Zod.
- Uses an idempotent upsert.
- Prevents duplicates through the `SavedBook` composite unique constraint.

### `DELETE /api/save/book`

Removes a saved book for the logged-in user.

- Requires a logged-in Supabase user.
- Validates `bookId` with Zod.
- Uses idempotent `deleteMany`.

### `POST /api/save/song`

Saves a song for the logged-in user.

- Requires a logged-in Supabase user.
- Validates `songId` with Zod.
- Uses an idempotent upsert.
- Prevents duplicates through the `SavedSong` composite unique constraint.

### `DELETE /api/save/song`

Removes a saved song for the logged-in user.

- Requires a logged-in Supabase user.
- Validates `songId` with Zod.
- Uses idempotent `deleteMany`.

### `POST /api/save/screen`

Saves a screen title for the logged-in user.

- Requires a logged-in Supabase user.
- Validates `screenTitleId` with Zod.
- Uses an idempotent upsert.
- Prevents duplicates through the `SavedScreen` composite unique constraint.

### `DELETE /api/save/screen`

Removes a saved screen title for the logged-in user.

- Requires a logged-in Supabase user.
- Validates `screenTitleId` with Zod.
- Uses idempotent `deleteMany`.

### `GET /api/profile/[username]`

Returns profile activity for a user.

- Validates `username` with Zod.
- Returns saved books, saved songs, saved screen titles, reviews, and quotes.
- Supports username, user ID, and email-prefix profile slugs.

## Planned Later Routes

- Testing endpoints or fixtures are deferred to Phase 11.

## Rules

- Validate request bodies and query params with Zod.
- Keep route handlers thin.
- Keep external API logic inside `lib/googleBooks.ts`.
- Keep iTunes API logic inside `lib/music/itunes.ts`.
- Keep TMDB API logic inside `lib/tmdb.ts`.
- Do not call Prisma directly from UI components.
- Do not expose server-only API keys.
- Do not add testing expansion during the saved-items phase.
- Render user content as escaped text, never raw HTML.

## Related Notes

- [[Backend Architecture]]
- [[Database Schema]]
- [[External APIs]]
