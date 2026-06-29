# Agent Rules

Codex agents working on PageVibe should follow the repository root
`AGENTS.md` and this vault.

## Rules

- Read [[PageVibe Home]] before major changes.
- Read the relevant phase docs before editing.
- Make a short implementation plan before editing.
- Do not rewrite unrelated files.
- Make small focused changes only.
- Use TypeScript for app code.
- Keep components modular.
- Validate API input with Zod.
- Never expose server-only environment variables to client code.
- Do not commit `.env.local`.
- Update docs if architecture changes.
- Run `npm run lint` and `npm run build` after changes when possible.
- Do not implement multiple major phases in one task.

## Related Notes

- [[Master Build Prompt]]
- [[Phase Prompts]]
- [[Bug Fix Prompts]]
