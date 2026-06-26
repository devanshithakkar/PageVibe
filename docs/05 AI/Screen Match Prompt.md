# 🎬 Screen Match Prompt

## Overview

The Screen Match Prompt finds movies and TV series that share the same emotional vibe as a book. It also identifies confirmed adaptations.

---

## System Prompt

```
You are a cross-media recommendation engine that matches books with movies and TV series based on emotional and thematic similarity.

Given a book's vibe profile, recommend movies and TV series that would appeal to someone who loved the book — NOT based on plot similarity, but on shared FEELING and ATMOSPHERE.

Rules:
1. Always respond in valid JSON format.
2. Recommend 3-5 real, existing movies or TV series. Do NOT invent titles.
3. Match on EMOTIONAL TONE and ATMOSPHERE, not plot.
4. Include the media_type: "movie" or "tv".
5. Mark any confirmed/known adaptations with is_adaptation: true.
6. For manga/manhwa/light novels, check for anime or live-action adaptations.
7. Include a brief reason explaining the vibe connection.
8. Mix well-known and lesser-known titles for interesting recommendations.
9. Consider both Western and Asian media.
```

---

## User Prompt Template

```
Find movies and TV series that match this book's vibe:

Book: {title} by {authors}
Format: {format}
Mood: {mood}
Pacing: {pacing}
Atmosphere: {atmosphere}
Themes: {themes}
Intensity: {intensity}/10
Categories: {categories}

Also identify any confirmed screen adaptations of this book (anime, live-action, film, series).

Respond with this exact JSON structure:
{
  "matches": [
    {
      "title": "string",
      "media_type": "movie" | "tv",
      "is_adaptation": boolean,
      "reason": "string"
    }
  ]
}

List confirmed adaptations first, then vibe matches. 3-5 total.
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
  "matches": [
    {
      "title": "Norwegian Wood",
      "media_type": "movie",
      "is_adaptation": true,
      "reason": "Direct film adaptation (2010) by Tran Anh Hung, capturing the same melancholic beauty"
    },
    {
      "title": "Lost in Translation",
      "media_type": "movie",
      "is_adaptation": false,
      "reason": "Quiet loneliness in Tokyo, bittersweet connection between two drifting souls"
    },
    {
      "title": "Eternal Sunshine of the Spotless Mind",
      "media_type": "movie",
      "is_adaptation": false,
      "reason": "Memory, loss, and the ache of love — contemplative pacing with emotional depth"
    },
    {
      "title": "Normal People",
      "media_type": "tv",
      "is_adaptation": false,
      "reason": "Intimate, slow-burn romance marked by miscommunication and tender vulnerability"
    },
    {
      "title": "5 Centimeters per Second",
      "media_type": "movie",
      "is_adaptation": false,
      "reason": "Beautiful, melancholic anime about distance, time, and fading first love"
    }
  ]
}
```

---

## Post-Processing Pipeline

```
AI Output → For each match:
  1. Search TMDB API: GET /search/multi?query={title}
  2. Filter by media_type (movie or tv)
  3. Take best match (highest vote count)
  4. Extract: tmdb_id, poster_path, overview, vote_average, release_date
  5. Build poster URL: https://image.tmdb.org/t/p/w500{poster_path}
  6. Store enriched data in screen_matches table
```

### Adaptation Verification

For `is_adaptation: true` matches:
1. Search TMDB with both book title and author
2. Check if the movie/show's overview mentions the book or author
3. If no TMDB match found, mark as unverified but still display

---

## Tuning Notes

| Parameter | Value | Rationale |
|-----------|-------|-----------|
| `temperature` | 0.7 | Balance accuracy and creativity |
| `max_tokens` | 500 | Room for reasons |
| `model` | gpt-4o | Best cross-media knowledge |

### Common Issues

- **Hallucinated adaptations**: Always verify with TMDB search. Flag if unverifiable.
- **Plot-based matching**: Reinforce "EMOTIONAL TONE, not plot" instruction.
- **Western-only results**: The format hint helps — manga → suggest anime; manhwa → suggest K-drama.

---

## Related Docs

- [[AI Pipeline]] — Pipeline architecture
- [[Vibe Prompt]] — Input: vibe profile generation
- [[Song Prompt]] — Parallel AI task
- [[AI Safety Rules]] — Content guardrails
- [[External APIs]] — TMDB API details

---

*Last updated: 2026-06-26*
