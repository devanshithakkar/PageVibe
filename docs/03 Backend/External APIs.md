# External APIs

PageVibe will integrate external APIs in separate phases.

## Providers

- Google Books API for search and book metadata.
- Gemini API using `gemini-3.5-flash` for vibe, song ranking, and screen
  classification.
- Apple iTunes Search API for song metadata and store links.
- TMDB API for movie and series metadata.

## iTunes Search Rules

- The iTunes Search API does not require an API key. Do not add or read an
  `ITUNES_API_KEY`.
- Call `https://itunes.apple.com/search` only from the server integration in
  `lib/music/itunes.ts`.
- Search with `media=music`, `entity=song`, `country=US`, and at most 10
  results per request.
- Validate Apple responses with Zod and normalize them into provider-neutral
  song candidates before ranking.
- Search iTunes before calling Gemini and persist only returned track IDs.
- Cache searches and keep request volume low because Apple rate-limits the
  public Search API.
- Do not download, host, or quote songs. Preview URLs are metadata only.

## TMDB Rules

- Read `TMDB_API_KEY` only from server code.
- Search TMDB before asking Gemini to classify or rank screen matches.
- Persist only real TMDB movie and series candidates.
- Keep confirmed adaptations separate from same-vibe matches.
- Do not label an adaptation unless evidence is strong.
- Use TMDB posters and metadata for display only.

## Rules

- Do not call external APIs from client components when keys are server-only.
- Cache or persist normalized results where appropriate.
- Handle provider failures with clear fallback states.

## Gemini Rules

- Read `GEMINI_API_KEY` only inside server-only modules.
- AI engines import from `lib/ai/index.ts`, not directly from the Gemini SDK.
- Keep `AI_PROVIDER="gemini"` and `GEMINI_MODEL="gemini-3.5-flash"` for all AI
  routes.
- Request JSON structured output and validate parsed responses with Zod before
  saving anything.
- Never send Gemini a song or screen title that was not first returned by
  iTunes or TMDB for ranking.

## Related Notes

- [[API Routes]]
- [[AI Pipeline]]
- [[Security Checklist]]
