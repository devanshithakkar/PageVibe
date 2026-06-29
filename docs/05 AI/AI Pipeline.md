# AI Pipeline

The AI pipeline turns reliable book metadata and external metadata into labeled,
spoiler-free interpretation. Phase 8 adds TMDB-backed movie and series matches.

## Implemented in Phase 6

1. Fetch stored book metadata from the database.
2. Check for an existing `VibeProfile`.
3. Return the cached profile when one exists.
4. If missing, call Gemini 3.5 Flash with a compact metadata-only context.
5. Request structured JSON output through the shared `lib/ai` provider layer.
6. Parse the JSON and validate it with Zod before persistence.
7. Store the result in `VibeProfile`.
8. Return the saved profile to the frontend.

Provider failures are mapped at the backend boundary. Exhausted API quota,
temporary rate limits, rejected credentials, and provider outages return typed,
actionable responses without exposing provider payloads or book metadata.

## Vibe Output Fields

- `overallVibe`
- `spoilerFreeSummary`
- `moodTags`
- `themes`
- `tone`
- `pacing`
- `emotionalIntensity`
- `musicKeywords`
- `screenKeywords`
- `bestReadingMood`

## Safety Rules

- Never present AI output as confirmed fact.
- Use only supplied book metadata.
- Do not invent plot details beyond metadata.
- Do not quote copyrighted text.
- Avoid spoilers.
- Fail gracefully when the book description is too weak to ground a safe vibe
  profile.
- Cache generated output in the database.
- Repeated calls must return cached data unless a future admin-only force
  regeneration flow is added.

## Current Boundaries

- Song recommendations are implemented only after iTunes returns real song
  candidates.
- TMDB screen matching is implemented with adaptations separated from same-vibe
  matches.
- Reviews and quotes are not implemented.
- Saved item personalization is not implemented.

## Implemented in Phase 7

1. Fetch the stored book and cached `VibeProfile`.
2. Return cached `BookSongMatch` records when they exist.
3. Generate iTunes search queries from `musicKeywords`, mood tags, and tone.
4. Search iTunes from the backend without an API key.
5. Deduplicate candidate tracks by `providerTrackId`.
6. Ask Gemini 3.5 Flash to rank only the real iTunes candidates.
7. Reject any ranked item whose `providerTrackId` was not supplied as a candidate.
8. Save `Song` and `BookSongMatch` rows.
9. Return song cards with iTunes and YouTube links.

## Implemented in Phase 8

1. Fetch the stored book and cached `VibeProfile`.
2. Return cached `BookScreenMatch` records when they exist.
3. Search TMDB by book title for possible adaptations.
4. Search TMDB by `screenKeywords`, mood tags, and themes for same-vibe
   candidates.
5. Deduplicate TMDB candidates by type and ID.
6. Ask Gemini 3.5 Flash to classify and rank only supplied TMDB candidates.
7. Keep adaptations and same-vibe results separate.
8. Require strong confidence before labeling an adaptation.
9. Save `ScreenTitle` and `BookScreenMatch` rows.
10. Return separate adaptation and same-vibe arrays.

## Provider Architecture

- `lib/ai/index.ts` is the only provider abstraction imported by AI engines.
- `lib/ai/gemini.ts` is server-only and reads `GEMINI_API_KEY` only on the
  server.
- `AI_PROVIDER` currently accepts `gemini`; `GEMINI_MODEL` selects the model
  and defaults to the stable `gemini-3.5-flash` model.
- A temporary `503` from the primary model retries once with
  `GEMINI_FALLBACK_MODEL`, which defaults to `gemini-2.5-flash`.
- Gemini receives a JSON Schema generated from each Zod output schema.
- Every response is parsed as JSON and validated with Zod again before a
  repository can save it.
- Provider errors are converted to safe application errors without exposing
  prompts, API keys, or raw provider payloads.

## Related Notes

- [[External APIs]]
- [[Database Schema]]
- [[Book Page]]
- [[Vibe Prompt]]
- [[AI Safety Rules]]
