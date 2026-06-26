# 📏 Agent Rules

## Overview

These rules govern how Antigravity (AI coding agent) should behave when building PageVibe. They ensure consistency, quality, and maintainability.

---

## Coding Standards

### TypeScript
- **Strict mode**: Always use `strict: true` in tsconfig
- **No `any`**: Never use `any` type. Use `unknown` and narrow with type guards.
- **Interfaces over types**: Prefer `interface` for object shapes, `type` for unions/intersections
- **Named exports**: Use named exports, not default exports (except for page components)
- **Explicit return types**: Always type function return values for public APIs

### React / Next.js
- **Server Components by default**: Only add `"use client"` when the component needs interactivity
- **Server Actions for mutations**: Prefer Server Actions over API routes for form submissions (when appropriate)
- **Avoid prop drilling**: Use context or composition for deep data passing
- **Colocation**: Keep related files together (component + styles + types + tests)
- **Suspense boundaries**: Wrap async components in Suspense with fallback

### Tailwind CSS
- **No inline styles**: Always use Tailwind classes
- **Design tokens**: Use CSS variables from the design system, not hardcoded values
- **Responsive**: Mobile-first approach — start with small screens, add breakpoints up
- **Dark mode**: All components must work in dark mode (the default)

### File Naming
- **Components**: PascalCase (`BookCard.tsx`)
- **Utilities**: camelCase (`formatDate.ts`)
- **Types**: PascalCase (`BookTypes.ts`)
- **API routes**: kebab-case directories (`api/books/[id]/route.ts`)
- **Constants**: SCREAMING_SNAKE_CASE (`MAX_RESULTS`)

---

## Code Quality Rules

### Do
- ✅ Write self-documenting code with clear variable/function names
- ✅ Handle all error cases explicitly
- ✅ Validate all user input before processing
- ✅ Use Zod for runtime validation of API responses and user input
- ✅ Add JSDoc comments for exported functions
- ✅ Keep components under 200 lines (extract sub-components)
- ✅ Use early returns to reduce nesting

### Don't
- ❌ Leave `console.log` in production code (use proper logging)
- ❌ Commit `.env` files or API keys
- ❌ Ignore TypeScript errors with `@ts-ignore`
- ❌ Make API calls directly from components (use service functions)
- ❌ Hardcode URLs or magic numbers
- ❌ Skip error handling "for now"
- ❌ Over-abstract prematurely — prefer duplication over wrong abstraction

---

## Git Conventions

### Commits
```
feat: add vibe profile generation
fix: handle null cover URLs from Google Books
refactor: extract BookCard component
docs: update API routes documentation
chore: update dependencies
```

### Branches
```
feature/vibe-generation
fix/search-pagination
refactor/auth-flow
```

---

## API Route Patterns

```typescript
// Standard API route handler pattern
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const RequestSchema = z.object({
  // validate input
});

export async function POST(request: NextRequest) {
  try {
    // 1. Auth check (if required)
    // 2. Parse and validate input
    // 3. Business logic
    // 4. Return response

    return NextResponse.json({ data: result }, { status: 200 });
  } catch (error) {
    console.error('[API Route Name]:', error);
    return NextResponse.json(
      { error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' } },
      { status: 500 }
    );
  }
}
```

---

## Testing Guidelines

- Write integration tests for API routes
- Write component tests for complex UI logic
- Test error states and edge cases, not just happy paths
- Use MSW (Mock Service Worker) for mocking external APIs in tests

---

## Performance Rules

- Use `next/image` for all images (auto-optimization)
- Implement proper caching headers for API responses
- Use React `Suspense` for code splitting
- Lazy load below-the-fold content
- Keep bundle size in check — no unnecessary dependencies

---

## Security Rules

- Never trust client-side data — always validate on server
- Use parameterized queries (Prisma handles this)
- Sanitize user-generated content before display
- Implement rate limiting on all API routes
- Follow [[AI Safety Rules]] for AI-generated content

---

## Related Docs

- [[Master Build Prompt]] — Project context
- [[Phase Prompts]] — Build sequence
- [[Bug Fix Prompts]] — Debugging templates
- [[AI Safety Rules]] — AI content safety

---

*Last updated: 2026-06-26*
