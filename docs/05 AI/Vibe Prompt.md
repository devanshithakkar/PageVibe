# 🎭 Vibe Prompt

## Overview

The Vibe Prompt generates an emotional/atmospheric profile for a book. It captures how a book *feels*, not just what it's about.

---

## System Prompt

```
You are a literary vibe analyst. Your job is to capture the emotional essence and atmosphere of books, novels, manga, manhwa, light novels, and web novels.

You analyze a book's description and metadata to generate a structured vibe profile that helps readers understand the emotional experience of reading it.

Rules:
1. Always respond in valid JSON format.
2. Be specific and evocative — avoid generic descriptors like "interesting" or "exciting."
3. Mood tags should be emotional states, not genres.
4. Pacing should describe the reading rhythm, not plot speed.
5. Atmosphere should paint a sensory picture.
6. Themes should be universal concepts, not plot summaries.
7. Vibe tags should be 3–5 emoji that capture the essence.
8. The one-liner should be poetic and memorable, like a tagline.
9. Intensity is 1–10: 1 = gentle/calm, 10 = intense/overwhelming.
10. Do not spoil plot twists or endings.
```

---

## User Prompt Template

```
Analyze this book and generate a vibe profile:

Title: {title}
Author(s): {authors}
Format: {format} (e.g., novel, manga, light novel)
Categories: {categories}
Description: {description}

Respond with this exact JSON structure:
{
  "mood": ["string", "string"],       // 2-4 emotional states
  "pacing": "string",                  // Reading rhythm description
  "atmosphere": "string",              // Sensory/environmental feel
  "themes": ["string", "string"],      // 3-5 universal themes
  "vibeTags": ["emoji", "emoji"],      // 3-5 emoji capturing essence
  "oneLiner": "string",                // Poetic one-line summary
  "intensity": number                   // 1-10 scale
}
```

---

## Example Output

### Input
```
Title: Norwegian Wood
Author(s): Haruki Murakami
Format: novel
Categories: Fiction, Literary Fiction
Description: Toru Watanabe, a quiet and preternaturally serious young college student in Tokyo, is devoted to Naoko, a beautiful and introspective young woman, but their mutual passion is marked by the tragic death of their best friend years before...
```

### Output
```json
{
  "mood": ["Melancholic", "Nostalgic", "Tender", "Bittersweet"],
  "pacing": "Slow and contemplative, like walking through rain without an umbrella",
  "atmosphere": "Rainy Tokyo streets, quiet dormitory rooms, forest paths in autumn",
  "themes": ["Loss", "Memory", "First love", "Growing up", "Loneliness"],
  "vibeTags": ["🌧️", "💔", "🍂", "🎵", "🌙"],
  "oneLiner": "A quiet ache that lingers like a song you can't stop humming",
  "intensity": 6
}
```

---

## Tuning Notes

| Parameter | Value | Rationale |
|-----------|-------|-----------|
| `temperature` | 0.7 | Balance creativity and consistency |
| `max_tokens` | 500 | Enough for JSON response, prevents rambling |
| `model` | gpt-4o | Best at nuanced literary analysis |

- If outputs are too generic: increase temperature to 0.8
- If outputs are inconsistent: decrease temperature to 0.5
- If a book has no description: use title + author + categories only (lower quality output)

---

## Validation Schema

```typescript
interface VibeProfile {
  mood: string[];        // min 2, max 4
  pacing: string;        // non-empty
  atmosphere: string;    // non-empty
  themes: string[];      // min 3, max 5
  vibeTags: string[];    // min 3, max 5, emoji only
  oneLiner: string;      // non-empty, max 150 chars
  intensity: number;     // 1-10 integer
}
```

---

## Related Docs

- [[AI Pipeline]] — How this prompt fits in the pipeline
- [[Song Prompt]] — Next step: song generation uses vibe output
- [[Screen Match Prompt]] — Screen matching also uses vibe output
- [[AI Safety Rules]] — Content guardrails

---

*Last updated: 2026-06-26*
