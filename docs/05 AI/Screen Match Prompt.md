# Screen Match Prompt

The screen match prompt classifies real TMDB movie and series candidates into
two separate groups: confirmed adaptations and same-vibe screen matches.

## Phase 8 Flow

1. Load the stored book and cached [[AI Pipeline|vibe profile]].
2. Search TMDB with the book title and author context.
3. Search TMDB with `VibeProfile.screenKeywords`, mood tags, and themes.
4. Deduplicate candidates by TMDB type and ID.
5. Ask Gemini to classify only the supplied TMDB candidates.
6. Treat an item as an adaptation only when evidence is strong.
7. Rank same-vibe results separately from adaptations.
8. Reject candidates not returned by TMDB.
9. Save `ScreenTitle` and `BookScreenMatch` rows.
10. Return separate adaptation and same-vibe arrays.

## Desired Output

- Title
- Format
- Match reason
- Similarity axis
- Confidence level
- Match type: `ADAPTATION` or `SAME_VIBE`

## Prompt Rules

- Do not claim an adaptation unless source metadata strongly supports it.
- Same-vibe recommendations are separate from confirmed adaptations.
- Never duplicate an adaptation as a same-vibe recommendation.
- Keep explanations spoiler-free.
- Do not invent titles, release dates, casts, or adaptation facts.
- Return only TMDB IDs supplied by the backend.
- If no adaptation is clearly supported, return an empty adaptation list.

## Current Boundaries

- TMDB is used only for metadata, posters, and candidate discovery.
- Reviews, quotes, saved items, and deployment work are not part of this phase.

## Related Notes

- [[AI Pipeline]]
- [[External APIs]]
- [[AI Safety Rules]]
