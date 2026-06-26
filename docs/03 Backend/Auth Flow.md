# 🔐 Auth Flow

## Overview

PageVibe uses Supabase Auth for authentication. It supports email/password and Google OAuth. Auth state is managed via Supabase's session cookies and the `@supabase/ssr` package.

---

## Auth Methods

### Email + Password
1. User enters email and password in `AuthModal`
2. Client calls `supabase.auth.signUp()` or `supabase.auth.signInWithPassword()`
3. Supabase returns session + user object
4. Session cookie is set automatically via `@supabase/ssr`

### Google OAuth
1. User clicks "Continue with Google"
2. Client calls `supabase.auth.signInWithOAuth({ provider: 'google' })`
3. User redirected to Google consent screen
4. Google redirects to `/api/auth/callback`
5. Callback handler exchanges code for session
6. User redirected to previous page

---

## Architecture

```mermaid
sequenceDiagram
  participant User
  participant Client as Next.js Client
  participant API as Next.js API
  participant Supabase as Supabase Auth

  Note over User,Supabase: Email/Password Flow
  User->>Client: Enter credentials
  Client->>Supabase: signInWithPassword()
  Supabase-->>Client: Session + User
  Client->>Client: Set cookie via @supabase/ssr

  Note over User,Supabase: Google OAuth Flow
  User->>Client: Click "Google"
  Client->>Supabase: signInWithOAuth()
  Supabase-->>User: Redirect to Google
  User->>Supabase: Consent + Code
  Supabase-->>API: Redirect to /callback
  API->>Supabase: Exchange code
  Supabase-->>API: Session
  API-->>User: Redirect + Set cookie
```

---

## Implementation

### Supabase Client Setup

```
src/
  lib/
    supabase/
      client.ts    ← Browser client (createBrowserClient)
      server.ts    ← Server component client (createServerClient)
      middleware.ts ← Middleware client (updateSession)
```

### Middleware

File: `src/middleware.ts`

- Runs on every request
- Refreshes session if needed (prevents silent expiry)
- Protects routes: `/profile`, `/api/reviews`, `/api/quotes`, `/api/saved`
- Redirects unauthenticated users to home with login prompt

### Protected API Routes

```typescript
// Pattern for protected API routes
export async function POST(request: Request) {
  const supabase = createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return Response.json(
      { error: { code: 'UNAUTHORIZED', message: 'Login required' } },
      { status: 401 }
    );
  }

  // ... handle request with user.id
}
```

---

## Session Management

| Concern | Strategy |
|---------|----------|
| Session storage | HTTP-only cookies via `@supabase/ssr` |
| Token refresh | Automatic via middleware on each request |
| Session expiry | Supabase default (1 hour access token, 1 week refresh) |
| Logout | `supabase.auth.signOut()` → clear cookies → redirect |
| Cross-tab sync | Supabase handles via `onAuthStateChange` |

---

## Database User Sync

When a user signs up via Supabase Auth:
1. Supabase creates a record in `auth.users`
2. A database trigger creates a corresponding record in `public.profiles`
3. The `profiles` table stores display name, avatar URL, and created_at

```sql
-- Trigger function (runs on Supabase)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, email)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

---

## Security Considerations

- API keys never exposed to client (server-side only)
- Row-Level Security (RLS) policies on all user-data tables
- CSRF protection via SameSite cookies
- Rate limiting on auth endpoints (handled by Supabase)
- Input validation on all user-submitted data

---

## Related Docs

- [[Backend Architecture]] — System architecture context
- [[Database Schema]] — User and profile data models
- [[Supabase Setup]] — Supabase project configuration
- [[API Routes]] — Which routes require auth
- [[Security Checklist]] — Full security review

---

*Last updated: 2026-06-26*
