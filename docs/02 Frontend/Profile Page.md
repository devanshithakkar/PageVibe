# Profile Page

The profile page collects the user's saved reading and recommendation context.

## MVP Content

- Saved books
- Saved songs
- Saved screen titles
- User reviews
- Favorite quotes
- Basic account state from [[Auth Flow]]

## Phase 10 Behavior

- The page is protected by Supabase Auth.
- The route redirects signed-in users to their own profile slug.
- Saved books, songs, and screen titles load from the database.
- Reviews and quotes load as user activity.
- Each section has an empty state.
- Saved items can be removed idempotently from profile cards.

## Later Content

- Favorite vibes
- Reading history
- Public profile privacy controls

## Related Notes

- [[Database Schema]]
- [[Components]]
- [[Security Checklist]]
