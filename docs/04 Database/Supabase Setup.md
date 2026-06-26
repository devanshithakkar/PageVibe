# 🟢 Supabase Setup

## Overview

PageVibe uses Supabase for Postgres database hosting and authentication. This document covers project setup, configuration, and operational procedures.

---

## Project Setup

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) → New Project
2. Choose organization
3. Set project name: `pagevibe`
4. Set database password (save securely)
5. Choose region closest to target users
6. Wait for project provisioning

### 2. Get Connection Details

From the Supabase Dashboard → Settings → Database:

```env
# .env.local

# Public (safe for client-side)
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

# Private (server-side only)
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Prisma
DATABASE_URL=postgresql://postgres.<project-ref>:<password>@aws-0-<region>.pooler.supabase.com:6543/postgres?pgbouncer=true
DIRECT_URL=postgresql://postgres.<project-ref>:<password>@aws-0-<region>.pooler.supabase.com:5432/postgres
```

### 3. Enable Google OAuth

1. Dashboard → Authentication → Providers → Google
2. Enable Google provider
3. Add Google OAuth credentials:
   - Client ID from Google Cloud Console
   - Client Secret from Google Cloud Console
4. Set redirect URL in Google Cloud Console:
   `https://<project-ref>.supabase.co/auth/v1/callback`

---

## Database Configuration

### Enable Row-Level Security

RLS must be enabled on ALL tables:

```sql
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE book_cache ENABLE ROW LEVEL SECURITY;
ALTER TABLE vibe_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE song_recs ENABLE ROW LEVEL SECURITY;
ALTER TABLE screen_matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_books ENABLE ROW LEVEL SECURITY;
```

### RLS Policies

```sql
-- Profiles: Users can read/update their own profile
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Book cache & AI content: Public read, service role write
CREATE POLICY "Anyone can view books"
  ON book_cache FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can view vibes"
  ON vibe_profiles FOR SELECT
  TO anon, authenticated
  USING (true);

-- Reviews: Public read, authenticated write, own-only update/delete
CREATE POLICY "Anyone can view reviews"
  ON reviews FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create reviews"
  ON reviews FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reviews"
  ON reviews FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own reviews"
  ON reviews FOR DELETE
  USING (auth.uid() = user_id);

-- Saved books: Own only
CREATE POLICY "Users can view own saves"
  ON saved_books FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can save books"
  ON saved_books FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unsave books"
  ON saved_books FOR DELETE
  USING (auth.uid() = user_id);
```

### User Profile Trigger

```sql
-- Auto-create profile when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, email)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

---

## Operational Procedures

### Backups
- Supabase Pro plan includes daily backups
- Free tier: Manual pg_dump or use Supabase CLI

### Monitoring
- Dashboard → Database → Query Performance
- Monitor connection pool usage
- Set up alerts for high query latency

### Migrations
- Use Prisma Migrate for schema changes
- Test migrations against a Supabase branch database (if on Pro)

---

## Related Docs

- [[Database Schema]] — Schema overview and ERD
- [[Prisma Models]] — ORM schema definitions
- [[Auth Flow]] — Authentication configuration
- [[Security Checklist]] — Security review items

---

*Last updated: 2026-06-26*
