# 🛡️ AI Safety Rules

## Overview

All AI-generated content passes through safety checks before being stored or displayed. These rules prevent harmful, misleading, or inappropriate content from reaching users.

---

## Content Guidelines

### Allowed Content
- Emotional descriptions (including sadness, anger, fear as moods)
- Literary analysis and criticism
- References to mature themes present in published books
- Cultural references and media recommendations
- Emoji and expressive language

### Prohibited Content
- Explicit sexual content in vibe descriptions
- Graphic violence descriptions beyond what the source material implies
- Hate speech or discriminatory language
- Political statements or propaganda
- Personal attacks on authors or creators
- Medical or legal advice disguised as recommendations
- Content that could be used to harass or harm

---

## Validation Rules

### Vibe Profile Validation

```typescript
function validateVibeProfile(vibe: unknown): ValidationResult {
  const checks = [
    // Structure checks
    { test: () => Array.isArray(vibe.mood), error: 'mood must be array' },
    { test: () => vibe.mood.length >= 2 && vibe.mood.length <= 4, error: 'mood must have 2-4 items' },
    { test: () => typeof vibe.pacing === 'string' && vibe.pacing.length > 0, error: 'pacing required' },
    { test: () => typeof vibe.atmosphere === 'string', error: 'atmosphere required' },
    { test: () => vibe.themes.length >= 3 && vibe.themes.length <= 5, error: 'themes must have 3-5 items' },
    { test: () => vibe.vibeTags.length >= 3 && vibe.vibeTags.length <= 5, error: 'vibeTags must have 3-5' },
    { test: () => vibe.oneLiner.length <= 150, error: 'oneLiner too long' },
    { test: () => vibe.intensity >= 1 && vibe.intensity <= 10, error: 'intensity must be 1-10' },

    // Content checks
    { test: () => !containsBlockedTerms(vibe.oneLiner), error: 'blocked content in oneLiner' },
    { test: () => !containsBlockedTerms(vibe.atmosphere), error: 'blocked content in atmosphere' },
    { test: () => !containsBlockedTerms(vibe.pacing), error: 'blocked content in pacing' },
  ];

  return runChecks(checks);
}
```

### Song Validation

```typescript
function validateSongs(songs: unknown[]): ValidationResult {
  const checks = [
    { test: () => songs.length >= 3 && songs.length <= 5, error: 'need 3-5 songs' },
    { test: () => songs.every(s => s.title && s.artist), error: 'each song needs title and artist' },
    { test: () => songs.every(s => s.title.length <= 200), error: 'song title too long' },
    { test: () => songs.every(s => !containsBlockedTerms(s.reason)), error: 'blocked content in reason' },
  ];

  return runChecks(checks);
}
```

### Screen Match Validation

```typescript
function validateScreenMatches(matches: unknown[]): ValidationResult {
  const checks = [
    { test: () => matches.length >= 3 && matches.length <= 5, error: 'need 3-5 matches' },
    { test: () => matches.every(m => m.title && m.media_type), error: 'each match needs title and type' },
    { test: () => matches.every(m => ['movie', 'tv'].includes(m.media_type)), error: 'invalid media type' },
    { test: () => matches.every(m => typeof m.is_adaptation === 'boolean'), error: 'is_adaptation must be boolean' },
    { test: () => matches.every(m => !containsBlockedTerms(m.reason)), error: 'blocked content in reason' },
  ];

  return runChecks(checks);
}
```

---

## Blocked Terms List

Maintain a blocklist of terms that should never appear in AI output. This is a living list updated as issues arise.

```typescript
const BLOCKED_PATTERNS = [
  // Explicit content
  /\b(explicit sexual|pornographic|erotic fiction)\b/i,
  // Harmful content
  /\b(self-harm|suicide method|how to)\b/i,
  // Discriminatory
  /\b(racial slur placeholder|hate speech placeholder)\b/i,
];

function containsBlockedTerms(text: string): boolean {
  return BLOCKED_PATTERNS.some(pattern => pattern.test(text));
}
```

---

## Rate Limiting

| Protection | Limit |
|-----------|-------|
| AI generation per user | 10 requests / minute |
| AI generation per IP (unauthenticated) | 5 requests / minute |
| Regeneration cooldown | 1 minute per book |
| Daily generation budget | Monitor via OpenAI dashboard |

---

## Monitoring

- Log all AI generation requests with input/output
- Track validation failure rate
- Alert on unusual patterns (high failure rate, cost spike)
- Weekly review of flagged content

---

## Incident Response

If harmful content is found in production:
1. Immediately delete the cached content from the database
2. Add the pattern to the blocklist
3. Regenerate affected book's AI content
4. Document the incident in [[Bugs]]

---

## Related Docs

- [[AI Pipeline]] — Pipeline architecture
- [[Vibe Prompt]] · [[Song Prompt]] · [[Screen Match Prompt]] — Prompts being validated
- [[Security Checklist]] — Broader security review
- [[Bugs]] — Incident documentation

---

*Last updated: 2026-06-26*
