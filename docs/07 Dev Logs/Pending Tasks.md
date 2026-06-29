# Pending Tasks

Track work that is known but not ready for immediate implementation.

## Backlog Rules

- Link each task to the relevant phase note.
- Keep tasks small and actionable.
- Move bugs to [[Bugs]].
- Move architectural decisions to [[Decisions]].

## Next Task

- Phase 13 deployment preparation is complete. No further implementation phase
  is queued.
- Before launch, manually create separate Supabase Preview and Production
  environments, create and commit the initial Prisma migration, review RLS,
  configure Vercel environment variables, and follow [[Deployment Checklist]].
- Production is deployed at `https://pagevibe.vercel.app`. The Supabase Session
  pooler, initial Prisma migration, public pages, Auth health, and book search
  are verified. Commit the generated migration before relying on Git-based
  deployments.
- Google OAuth is enabled and the production authorization endpoint redirects
  successfully to Google. Complete one interactive login to verify callback
  cookies and profile creation.
- Replace the process-local AI rate limiter with shared storage before scaling
  across multiple production instances.
- Add `GEMINI_API_KEY` and `AI_PROVIDER="gemini"` to each deployment environment,
  then retry Dune vibe generation with Gemini 3.5 Flash.

## Related Notes

- [[Feature Roadmap]]
- [[Phase Prompts]]
