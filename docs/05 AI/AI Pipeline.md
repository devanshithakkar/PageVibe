# 🤖 AI Pipeline

## Overview

The AI Pipeline handles all AI-generated content in PageVibe. It uses OpenAI's GPT-4o model with structured JSON output to generate vibe profiles, song recommendations, and screen matches for books.

---

## Pipeline Architecture

```mermaid
flowchart TD
  A[Client Request] --> B[API Route Handler]
  B --> C{Check DB Cache}
  C -->|Hit| D[Return Cached Data]
  C -->|Miss| E[Build Prompt]
  E --> F[Call OpenAI API]
  F --> G[Parse JSON Response]
  G --> H{Valid?}
  H -->|Yes| I[Enrich with External APIs]
  H -->|No| J[Retry with Fallback Prompt]
  J --> G
  I --> K[Store in Database]
  K --> L[Return to Client]
```

---

## Three AI Tasks

### 1. Vibe Profile Generation

- **Input**: Book title, author, description, categories
- **Output**: Structured vibe profile (mood, pacing, atmosphere, themes, tags, one-liner)
- **Prompt**: [[Vibe Prompt]]
- **Cache**: Permanent (until manually regenerated)

### 2. Song Recommendations

- **Input**: Book title, author, vibe profile (mood, themes, atmosphere)
- **Output**: 3–5 song recommendations with title and artist
- **Post-processing**: Search Spotify API for each song → get track ID, embed URL, album art
- **Prompt**: [[Song Prompt]]
- **Cache**: Permanent

### 3. Screen Matching

- **Input**: Book title, author, vibe profile, genre
- **Output**: 3–5 movie/series recommendations + confirmed adaptations flag
- **Post-processing**: Search TMDB API for each title → get poster, rating, overview
- **Prompt**: [[Screen Match Prompt]]
- **Cache**: Permanent

---

## Technical Implementation

### OpenAI Client Setup

```typescript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
```

### Generation Pattern

```typescript
async function generateVibeProfile(book: BookInfo): Promise<VibeProfile> {
  const prompt = buildVibePrompt(book);

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: VIBE_SYSTEM_PROMPT },
      { role: 'user', content: prompt },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
    max_tokens: 500,
  });

  const content = completion.choices[0].message.content;
  return JSON.parse(content) as VibeProfile;
}
```

### Error Handling

| Error | Strategy |
|-------|----------|
| Rate limit (429) | Exponential backoff, max 3 retries |
| Invalid JSON | Retry with stricter prompt |
| Timeout | 30-second timeout, return error |
| API down | Return 503, show fallback UI |
| Hallucinated data | Validate against schema before storing |

### Cost Control

- Cache all AI responses permanently
- Rate-limit generation endpoints (10 req/min per user)
- Use `max_tokens` to cap response length
- Monitor usage via OpenAI dashboard
- Set monthly budget alerts

---

## Data Flow

```
Book Metadata → [Vibe Prompt] → OpenAI → Vibe Profile → DB Cache
                                                      ↓
Vibe Profile  → [Song Prompt] → OpenAI → Song Titles → Spotify Search → DB Cache
                                                      ↓
Vibe Profile  → [Screen Match Prompt] → OpenAI → Titles → TMDB Search → DB Cache
```

---

## Safety

All AI outputs pass through safety rules before being displayed. See [[AI Safety Rules]] for details.

---

## Related Docs

- [[Vibe Prompt]] — System and user prompts for vibe generation
- [[Song Prompt]] — Prompts for song recommendation
- [[Screen Match Prompt]] — Prompts for movie/series matching
- [[AI Safety Rules]] — Content safety guardrails
- [[External APIs]] — Spotify and TMDB integration details
- [[API Routes]] — Endpoints that trigger AI generation

---

*Last updated: 2026-06-26*
