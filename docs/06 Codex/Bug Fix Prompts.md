# Bug Fix Prompts

Use these prompts when fixing PageVibe bugs.

## General Bug Fix Prompt

Read [[Agent Rules]] and the docs for the affected area. Reproduce the issue,
identify the smallest focused fix, avoid unrelated rewrites, and validate with
the relevant checks.

## Backend Bug Prompt

Read [[Backend Architecture]] and [[API Routes]]. Confirm Zod validation, auth
boundaries, server-only environment handling, and Prisma access patterns before
editing.

## AI Bug Prompt

Read [[AI Pipeline]], [[Vibe Prompt]], [[Song Prompt]], [[Screen Match Prompt]],
and [[AI Safety Rules]]. Confirm whether the bug is prompt behavior, source data,
or display logic.
