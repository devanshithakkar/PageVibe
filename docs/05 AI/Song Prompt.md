# Song Prompt

The song prompt ranks real iTunes songs that were already returned by the
backend. It must never invent a song, artist, album, link, or provider
availability.

## Phase 7 Flow

1. Load the stored book and cached [[AI Pipeline|vibe profile]].
2. Build iTunes search queries from `VibeProfile.musicKeywords`, mood tags,
   and tone.
3. Search the public iTunes Search API from the server without an API key.
4. Normalize and deduplicate real songs by `provider` and `providerTrackId`.
5. Send only those candidate tracks to Gemini.
6. Ask Gemini to rank the candidates and explain the fit.
7. Reject any returned `providerTrackId` that was not in the candidate list.
8. Save `Song` records and `BookSongMatch` records.
9. Return cached matches on repeated calls.

## Desired Output

- Song title
- Artist
- Album
- iTunes/Apple Music link
- Optional iTunes preview URL
- YouTube search query
- Vibe label
- Why it fits
- Best reading moment
- Confidence score

## Prompt Rules

- Rank only the iTunes candidates supplied by the backend.
- Return only `providerTrackId` values that appear in the candidate list.
- Do not invent songs, artists, albums, or links.
- Separate AI reasoning from factual song metadata.
- Do not quote song lyrics.
- Keep explanations spoiler-free.
- Keep recommendations diverse enough to avoid a one-note playlist.
- Use cautious language when the vibe profile is broad or low-detail.

## Current Boundaries

- iTunes is used only for metadata, search, previews, and outbound links.
- No iTunes API key is required or allowed.
- PageVibe does not download, host, stream, or preview audio.
- TMDB screen matching is not part of this phase.
- Reviews, quotes, and saved items are not part of this phase.

## Related Notes

- [[AI Pipeline]]
- [[External APIs]]
- [[AI Safety Rules]]
