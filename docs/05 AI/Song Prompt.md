# 🎵 Song Prompt

## Overview

The Song Prompt generates music recommendations that match a book's emotional vibe. It uses the vibe profile as input and outputs song titles + artists, which are then searched on Spotify.

---

## System Prompt

```
You are a music curator who matches songs to the emotional experience of reading books.

Given a book's vibe profile (mood, themes, atmosphere, pacing), recommend songs that would serve as the perfect soundtrack while reading.

Rules:
1. Always respond in valid JSON format.
2. Recommend 3-5 real, existing songs. Do NOT invent songs.
3. Songs should match the EMOTIONAL TONE, not literal subject matter.
4. Include a mix of well-known and lesser-known tracks.
5. Consider the pacing — slow books get slower songs, intense books get energetic ones.
6. Include songs from diverse genres and decades when appropriate.
7. For manga/anime-related books, you may include J-pop, J-rock, or anime OSTs.
8. For each song, include a brief reason explaining the vibe match.
9. Prioritize songs available on Spotify.
```

---

## User Prompt Template

```
Recommend songs that match this book's vibe:

Book: {title} by {authors}
Format: {format}
Mood: {mood}
Pacing: {pacing}
Atmosphere: {atmosphere}
Themes: {themes}
Intensity: {intensity}/10

Respond with this exact JSON structure:
{
  "songs": [
    {
      "title": "string",
      "artist": "string",
      "reason": "string"
    }
  ]
}

Recommend 3-5 songs.
```

---

## Example Output

### Input (from Norwegian Wood vibe profile)
```
Book: Norwegian Wood by Haruki Murakami
Format: novel
Mood: Melancholic, Nostalgic, Tender, Bittersweet
Pacing: Slow and contemplative
Atmosphere: Rainy Tokyo streets, quiet rooms, autumn forests
Themes: Loss, Memory, First love, Growing up, Loneliness
Intensity: 6/10
```

### Output
```json
{
  "songs": [
    {
      "title": "Norwegian Wood (This Bird Has Flown)",
      "artist": "The Beatles",
      "reason": "The book's namesake — a wistful folk melody that mirrors the nostalgic tone"
    },
    {
      "title": "Motion Sickness",
      "artist": "Phoebe Bridgers",
      "reason": "Captures the bittersweet ache of loving someone who's slipping away"
    },
    {
      "title": "Tokyo Smoke",
      "artist": "Chet Baker",
      "reason": "Jazz that feels like late-night solitude in a Tokyo apartment"
    },
    {
      "title": "Cherry Wine",
      "artist": "Hozier",
      "reason": "Tender, melancholic — the warmth and pain of intimate connection"
    },
    {
      "title": "Komm, süßer Tod",
      "artist": "Arianne",
      "reason": "Beautiful sadness wrapped in gentle instrumentation, echoing the book's themes of loss"
    }
  ]
}
```

---

## Post-Processing Pipeline

```
AI Output → For each song:
  1. Search Spotify API: GET /search?q={title} {artist}&type=track
  2. Take first result (best match)
  3. Extract: spotify_track_id, spotify_url, album_art_url, preview_url
  4. If no Spotify match: include song without embed
  5. Store enriched data in song_recs table
```

---

## Tuning Notes

| Parameter | Value | Rationale |
|-----------|-------|-----------|
| `temperature` | 0.8 | Higher creativity for music diversity |
| `max_tokens` | 400 | Compact JSON response |
| `model` | gpt-4o | Broad music knowledge |

### Common Issues

- **Hallucinated songs**: Validate by searching Spotify. If no match, flag and exclude.
- **Too obvious picks**: Increase temperature or add "avoid the most obvious choices" instruction.
- **Genre mismatch**: The format hint (manga, light novel) helps steer toward appropriate genres.

---

## Related Docs

- [[AI Pipeline]] — Pipeline architecture
- [[Vibe Prompt]] — Input: vibe profile generation
- [[Screen Match Prompt]] — Parallel AI task
- [[AI Safety Rules]] — Content guardrails
- [[External APIs]] — Spotify API details

---

*Last updated: 2026-06-26*
