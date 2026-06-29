# Testing Checklist

Testing should cover frontend behavior, API boundaries, database access, and AI
output handling.

## Commands

- `npm run test` runs the Vitest unit/component/API suite.
- `npm run test:e2e` runs the Playwright browser smoke suite.
- `npm run lint` checks code quality.
- `npm run build` verifies the production Next.js build.

## Checklist

- Core pages render in smoke tests.
- Search route returns mocked results.
- API inputs are validated with Zod.
- Auth-protected writes reject signed-out users.
- Logged-in review writes are tested with mocked auth.
- Long quotes are rejected.
- Spoiler content can be blurred and revealed.
- Vibe generation is tested with mocked AI persistence.
- Song generation is tested with mocked iTunes/Gemini ranking persistence.
- Saved item writes are tested through idempotent API behavior.
- Playwright covers home, search, and book detail navigation.
- Real Gemini, iTunes, and TMDB APIs are not called in tests.
- Build passes before deployment.

## Phase 11 Notes

- Vitest is the default test runner.
- React Testing Library covers interactive components.
- Playwright is configured for critical E2E flows.
- External providers are mocked in tests.

## Related Notes

- [[API Routes]]
- [[AI Safety Rules]]
- [[Deployment Checklist]]
