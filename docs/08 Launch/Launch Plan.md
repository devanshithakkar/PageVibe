# 🚢 Launch Plan

## Overview

Step-by-step plan for launching PageVibe from development to production.

---

## Pre-Launch Timeline

| Day | Task | Owner |
|-----|------|-------|
| T-14 | Complete all MVP features | Dev |
| T-10 | Complete [[Testing Checklist]] | Dev |
| T-7 | Complete [[Security Checklist]] | Dev |
| T-5 | Staging deployment + QA testing | Dev |
| T-3 | Fix all critical/high bugs | Dev |
| T-2 | Complete [[Deployment Checklist]] | Dev |
| T-1 | Final staging review | Dev |
| T-0 | 🚀 Production deploy | Dev |

---

## Launch Day Checklist

### Morning (Pre-Launch)
- [ ] Run full test suite one last time
- [ ] Verify staging environment matches production config
- [ ] Check all API quotas and rate limits
- [ ] Verify OpenAI budget limits are set
- [ ] Confirm Supabase is on appropriate plan for expected traffic
- [ ] Back up staging database

### Launch
- [ ] Merge `develop` → `main`
- [ ] Monitor Vercel build and deployment
- [ ] Verify production URL is live
- [ ] Run smoke tests on production:
  - [ ] Home page loads
  - [ ] Search works
  - [ ] Book page loads with AI content
  - [ ] Auth flow works
  - [ ] Save/review/quote works

### Post-Launch (First Hour)
- [ ] Monitor error rates in Vercel/Sentry
- [ ] Monitor Supabase dashboard for connection issues
- [ ] Monitor OpenAI usage for unexpected spikes
- [ ] Check Google Books API quota usage
- [ ] Respond to any critical bugs immediately

---

## Monitoring Plan

### Metrics to Track

| Metric | Tool | Alert Threshold |
|--------|------|----------------|
| Error rate | Vercel Analytics / Sentry | > 5% |
| Response time | Vercel Analytics | P95 > 3s |
| AI generation cost | OpenAI Dashboard | > $10/day |
| Database connections | Supabase Dashboard | > 80% pool |
| Auth failures | Supabase Dashboard | > 10/hour |
| API rate limit hits | Custom logging | > 50/hour |

### First Week Cadence
- Check monitoring dashboards every 4 hours
- Review error logs daily
- Check API costs daily
- Review user feedback (if any channels are set up)

---

## Rollback Criteria

Roll back to previous deployment if:
- [ ] Error rate exceeds 10%
- [ ] Data corruption detected
- [ ] Security vulnerability discovered
- [ ] AI generates harmful content
- [ ] Database becomes unresponsive
- [ ] Cost exceeds 5x expected budget

### Rollback Procedure
1. In Vercel dashboard: Promote previous deployment
2. If database migration caused issue: `npx prisma migrate resolve`
3. If AI content is problematic: Truncate cached AI tables
4. Document everything in [[Bugs]] and [[Daily Log]]

---

## Post-Launch Tasks

### Week 1
- [ ] Monitor and stabilize
- [ ] Fix any bugs found by early users
- [ ] Optimize slow queries identified in monitoring
- [ ] Adjust AI prompts based on output quality

### Week 2
- [ ] Review analytics data
- [ ] Identify most-searched books
- [ ] Evaluate AI generation costs
- [ ] Plan Phase 2 features based on usage data

---

## Communication

### Internal
- Update [[Daily Log]] with launch notes
- Document any issues in [[Bugs]]
- Record decisions in [[Decisions]]

### External (Post-MVP)
- Social media announcement
- Product Hunt launch (when ready)
- Blog post about the tech stack

---

## Related Docs

- [[Deployment Checklist]] — Technical deployment steps
- [[Testing Checklist]] — Pre-launch testing
- [[Security Checklist]] — Security review
- [[Feature Roadmap]] — What comes next
- [[Daily Log]] — Progress tracking
- [[Bugs]] — Issue tracking

---

*Last updated: 2026-06-26*
