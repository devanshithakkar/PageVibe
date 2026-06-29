# Components

Components should be modular, typed, and reusable.

## Planned Component Groups

- Search controls: `HeroSearch`
- Layout: `Navbar`, `Footer`, `PageShell`
- Result cards: `BookCard`
- Book metadata panels: `BookHero`, `BookTabs`
- Vibe profile sections: `VibeCard`
- Recommendation lists: `SongCard`, `ScreenCard`
- Review and quote cards: `ReviewCard`, `QuoteCard`
- Utility states: `EmptyState`, `LoadingSkeleton`
- Profile saved-item lists: composed from `BookCard`
- Authentication: `GoogleAuthCard` starts the Supabase Google OAuth flow
- Product guidance: `HowPageVibeWorks` and `PreviewNotice` distinguish live
  functionality from fictional interface samples
- Form primitives: static search/filter controls for Phase 1

## Rules

- Use TypeScript props.
- Keep server and client components separated intentionally.
- Put reusable UI primitives under the shadcn-compatible `components/ui`
  structure.
- Use fake data only in Phase 1 static UI.
- Keep `BookTabs` as the only client component unless another interaction truly
  requires browser state.

## Phase 1 Implementation Notes

- Home route: `/`
- Search route: `/search`
- Book detail route: `/book/[id]`
- Profile route: `/profile/[username]`
- Mock data source: `lib/mock-data.ts`
- No backend, auth, database, or external API calls are connected.

## Related Notes

- [[Design System]]
- [[Search Page]]
- [[Book Page]]
- [[Profile Page]]
