# 🔒 Security Checklist

## Overview

Security review checklist for PageVibe. Complete before production deployment.

---

## Authentication & Authorization

- [ ] Supabase Auth properly configured
- [ ] Session tokens stored in HTTP-only cookies (via @supabase/ssr)
- [ ] Session refresh handled in middleware
- [ ] Protected API routes check authentication
- [ ] Users can only modify their own data (authorization checks)
- [ ] RLS policies enabled and tested on all tables
- [ ] Google OAuth redirect URIs restricted to known domains
- [ ] No auth bypass possible via direct API calls

---

## API Security

- [ ] All API keys stored in environment variables (not in client code)
- [ ] `NEXT_PUBLIC_` prefix only used for truly public values
- [ ] Rate limiting implemented on all API routes
- [ ] Input validation on all user-submitted data (Zod schemas)
- [ ] SQL injection prevented (Prisma parameterized queries)
- [ ] XSS prevention: user content sanitized before display
- [ ] CORS properly configured
- [ ] Request size limits set on POST/PUT endpoints
- [ ] Error messages don't expose internal details

---

## Data Security

- [ ] Database connection uses SSL
- [ ] Supabase service role key never exposed to client
- [ ] User passwords handled by Supabase (never by our code)
- [ ] Sensitive data encrypted at rest (Supabase default)
- [ ] Database backups enabled
- [ ] No PII logged in server logs

---

## AI Safety

- [ ] AI output validated before storage (see [[AI Safety Rules]])
- [ ] Blocked content filter active
- [ ] Rate limiting on AI generation endpoints
- [ ] AI responses don't include harmful content
- [ ] User prompts not passed directly to AI (system controls the prompt)
- [ ] AI cost budget alerts configured

---

## Infrastructure

- [ ] HTTPS enforced (Vercel default)
- [ ] Security headers configured:
  - [ ] `X-Content-Type-Options: nosniff`
  - [ ] `X-Frame-Options: DENY`
  - [ ] `X-XSS-Protection: 1; mode=block`
  - [ ] `Referrer-Policy: strict-origin-when-cross-origin`
  - [ ] `Content-Security-Policy` (appropriate policy)
- [ ] `.env.local` in `.gitignore`
- [ ] No secrets committed to git history
- [ ] Dependencies scanned for vulnerabilities (`npm audit`)

---

## Third-Party APIs

- [ ] Google Books API key restricted by referrer/IP
- [ ] OpenAI API key has usage limits set
- [ ] Spotify credentials use client credentials flow (no user tokens stored)
- [ ] TMDB API key/token properly secured
- [ ] All external API calls go through backend (never client-side)

---

## User Data

- [ ] Privacy policy drafted (for production launch)
- [ ] User can delete their account and all associated data
- [ ] No unnecessary data collection
- [ ] Review/quote content is properly attributed to users
- [ ] Saved books list is private (only visible to the user)

---

## Incident Response

- [ ] Error monitoring configured
- [ ] Alerting set up for unusual activity patterns
- [ ] Rollback procedure documented in [[Deployment Checklist]]
- [ ] Bug reporting process documented in [[Bugs]]

---

## Related Docs

- [[AI Safety Rules]] — AI content safety
- [[Auth Flow]] — Authentication implementation
- [[Supabase Setup]] — Database security configuration
- [[Deployment Checklist]] — Deployment procedure
- [[Bugs]] — Incident documentation

---

*Last updated: 2026-06-26*
