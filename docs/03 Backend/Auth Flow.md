# Auth Flow

Supabase Auth handles PageVibe identity with Google OAuth and logout. Public
pages remain browsable while signed out; the profile route is protected.

## Implemented in Phase 4

- `/login` page with Google OAuth sign-in and account creation.
- `/signup` redirects to the single Google sign-in page.
- `/auth/callback` exchanges the PKCE authorization code for a cookie-backed
  Supabase session.
- `/` forwards OAuth authorization codes to `/auth/callback` when Supabase
  falls back to the configured Site URL instead of the requested redirect URL.
- Logout form action.
- Protected `/profile/[username]` route.
- Current user helper in `lib/auth.ts`.
- Browser Supabase helper in `lib/supabase/client.ts`.
- Server Supabase helper in `lib/supabase/server.ts`.
- Cookie-refresh proxy in `proxy.ts`.
- Navbar auth state that shows login when signed out and profile/logout when
  signed in.

## Profile Row Creation

After Google sign-in, PageVibe creates or updates a `User` profile row with the
Supabase Auth user ID, email, display name, and avatar. This runs only when
`DATABASE_URL` exists, so local setup can still build without a migrated
database.

## Google Provider Setup

1. Create a Google OAuth Web application in Google Auth Platform.
2. Add `https://pagevibe.vercel.app` as an authorized JavaScript origin.
3. Copy the Supabase callback URL shown under Authentication > Providers >
   Google into Google Authorized redirect URIs.
4. Add the Google Client ID and Client Secret to the Supabase Google provider
   settings and enable the provider.
5. In Supabase URL Configuration, set the Site URL to
   `https://pagevibe.vercel.app` and allow
   `https://pagevibe.vercel.app/auth/callback` as a redirect URL.

## Security Rules

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` may be used by
  browser code.
- `SUPABASE_SERVICE_ROLE_KEY` is server-only and must not be imported into
  client components or browser helpers.
- Server helpers verify the current user with Supabase before allowing protected
  pages or future write actions.
- Future write APIs must call the current-user helper and reject
  unauthenticated users before mutation.
- Do not log passwords, session tokens, service-role keys, or auth cookies.
- Google Client Secret belongs in Supabase provider settings, not PageVibe
  environment variables or client code.

## Current Status

- The Google provider is enabled in Supabase.
- The production authorization endpoint redirects successfully to Google.
- The production root fallback forwards returned OAuth codes to the secure
  callback route.
- Complete one fresh interactive login after the fallback deployment to verify
  the Navbar and protected book actions retain the session.

## Related Notes

- [[Supabase Setup]]
- [[API Routes]]
- [[Security Checklist]]
