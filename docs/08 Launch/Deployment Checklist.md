# 🚀 Deployment Checklist

## Overview

Pre-deployment checklist for shipping PageVibe to production on Vercel.

---

## Pre-Deployment

### Environment Variables
- [ ] All env vars set in Vercel dashboard:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
  - [ ] `OPENAI_API_KEY`
  - [ ] `GOOGLE_BOOKS_API_KEY`
  - [ ] `SPOTIFY_CLIENT_ID`
  - [ ] `SPOTIFY_CLIENT_SECRET`
  - [ ] `TMDB_API_KEY`
  - [ ] `TMDB_ACCESS_TOKEN`
  - [ ] `DATABASE_URL`
  - [ ] `DIRECT_URL`
- [ ] No secrets in client-side code (check for `NEXT_PUBLIC_` misuse)
- [ ] `.env.local` is in `.gitignore`

### Database
- [ ] Prisma migrations applied to production database
- [ ] RLS policies enabled on all tables
- [ ] User profile trigger installed
- [ ] Connection pooling configured (pgbouncer URL)
- [ ] Database backup configured

### Auth
- [ ] Supabase Auth redirect URLs set for production domain
- [ ] Google OAuth redirect URI updated to production URL
- [ ] Email templates customized (if applicable)

### Build
- [ ] `npm run build` succeeds locally with no errors
- [ ] No TypeScript errors (`npx tsc --noEmit`)
- [ ] No ESLint errors (`npm run lint`)
- [ ] All pages render correctly in production build (`npm run start`)

---

## Deployment

### Vercel Setup
- [ ] Connect GitHub repository to Vercel
- [ ] Set build command: `prisma generate && next build`
- [ ] Set output directory: `.next`
- [ ] Set Node.js version: 20.x
- [ ] Enable Edge Functions if needed
- [ ] Set up custom domain (if applicable)

### Deploy
- [ ] Push to `main` branch (triggers auto-deploy)
- [ ] Verify build completes in Vercel dashboard
- [ ] Check deployment URL loads correctly

---

## Post-Deployment Verification

### Functional Tests
- [ ] Home page loads
- [ ] Search returns results
- [ ] Book page displays correctly
- [ ] Vibe profile generates on first visit
- [ ] Song recommendations load with Spotify embeds
- [ ] Screen matches load with TMDB posters
- [ ] User can sign up (email)
- [ ] User can sign in (Google OAuth)
- [ ] User can save a book
- [ ] User can write a review
- [ ] User can save a quote
- [ ] Profile page shows saved items
- [ ] User can sign out

### Performance
- [ ] Lighthouse score > 90 (Performance)
- [ ] Lighthouse score > 90 (Accessibility)
- [ ] Lighthouse score > 90 (Best Practices)
- [ ] Lighthouse score > 90 (SEO)
- [ ] First Contentful Paint < 1.5s
- [ ] Largest Contentful Paint < 2.5s

### Monitoring
- [ ] Vercel Analytics enabled
- [ ] Error monitoring set up (Vercel or Sentry)
- [ ] OpenAI usage dashboard accessible
- [ ] Supabase dashboard monitoring active

---

## Rollback Plan

If issues are found after deployment:
1. Revert to previous deployment in Vercel dashboard
2. Roll back database migration if needed: `npx prisma migrate resolve`
3. Document issue in [[Bugs]]
4. Fix and redeploy

---

## Related Docs

- [[Testing Checklist]] — Pre-deployment testing
- [[Security Checklist]] — Security review
- [[Launch Plan]] — Full launch strategy
- [[Backend Architecture]] — System architecture

---

*Last updated: 2026-06-26*
