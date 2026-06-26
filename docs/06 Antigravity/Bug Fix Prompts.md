# 🐛 Bug Fix Prompts

## Overview

Reusable prompt templates for debugging common issues in PageVibe. Copy and customize these when filing bug reports or asking Antigravity to fix issues.

---

## Template: General Bug Fix

```
BUG: [Short description]

EXPECTED: [What should happen]
ACTUAL: [What actually happens]

STEPS TO REPRODUCE:
1. [Step 1]
2. [Step 2]
3. [Step 3]

ERROR OUTPUT:
[Paste error message or console output]

RELEVANT FILES:
- [file path 1]
- [file path 2]

SUSPECTED CAUSE: [Your hypothesis, if any]

FIX REQUIREMENTS:
- Fix the bug
- Add error handling to prevent recurrence
- Do not break existing functionality
```

---

## Template: API Route Error

```
BUG: API route [route path] returns [status code]

REQUEST:
- Method: [GET/POST/etc]
- URL: /api/[route]
- Body: [request body if applicable]
- Auth: [authenticated/unauthenticated]

EXPECTED RESPONSE:
[Expected JSON]

ACTUAL RESPONSE:
[Actual JSON or error]

SERVER LOGS:
[Paste relevant server logs]

RELEVANT FILES:
- app/api/[route]/route.ts
- src/lib/api/[service].ts

Reference: docs/03 Backend/API Routes.md for expected behavior.
```

---

## Template: AI Generation Issue

```
BUG: AI [vibe/song/screen] generation [fails/returns bad data]

BOOK:
- Title: [book title]
- Google Books ID: [id]

AI INPUT:
[Paste the prompt sent to OpenAI]

AI OUTPUT:
[Paste the raw response]

ISSUE:
- [ ] Invalid JSON response
- [ ] Missing required fields
- [ ] Hallucinated content
- [ ] Inappropriate content
- [ ] Incorrect data type

RELEVANT FILES:
- src/lib/api/openai.ts
- app/api/books/[id]/[vibe|songs|screens]/route.ts

Reference: docs/05 AI/[Vibe Prompt|Song Prompt|Screen Match Prompt].md
```

---

## Template: Auth Issue

```
BUG: Authentication [login/signup/session] issue

FLOW: [email/Google OAuth]

STEPS:
1. [What the user did]
2. [What happened]

EXPECTED: [Expected behavior]
ACTUAL: [Actual behavior]

CONSOLE ERRORS:
[Browser console output]

NETWORK TAB:
[Relevant request/response from network tab]

RELEVANT FILES:
- src/lib/supabase/client.ts
- src/lib/supabase/server.ts
- src/middleware.ts
- app/api/auth/callback/route.ts

Reference: docs/03 Backend/Auth Flow.md
```

---

## Template: UI/Styling Bug

```
BUG: [Component name] displays incorrectly on [device/breakpoint]

EXPECTED:
[Description or screenshot of expected appearance]

ACTUAL:
[Description or screenshot of actual appearance]

ENVIRONMENT:
- Browser: [Chrome/Safari/Firefox]
- Screen size: [width x height]
- Dark mode: [yes/no]

RELEVANT FILES:
- src/components/[path to component]

Reference: docs/02 Frontend/Design System.md for design tokens.
```

---

## Template: Database Issue

```
BUG: Database [query/migration/connection] issue

OPERATION: [What was being attempted]
ERROR:
[Paste Prisma or SQL error]

QUERY:
[The Prisma query or raw SQL that failed]

RELEVANT FILES:
- prisma/schema.prisma
- src/lib/prisma.ts
- [file making the query]

Reference: docs/04 Database/Prisma Models.md
```

---

## Usage Tips

1. Always include the **exact error message** — don't paraphrase
2. Include **relevant file paths** so the agent knows where to look
3. Reference the **appropriate documentation** for expected behavior
4. Describe what you've **already tried** to avoid duplicate work
5. Log bugs in [[Bugs]] for tracking

---

## Related Docs

- [[Master Build Prompt]] — Full project context
- [[Agent Rules]] — Coding standards to follow during fixes
- [[Bugs]] — Bug tracking log
- [[Phase Prompts]] — Build phase context

---

*Last updated: 2026-06-26*
