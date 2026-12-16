# AGENTS.md

## Agent skills

### Issue tracker

Issues tracked in GitHub Issues (yanniboi/SprunkiVR) via `gh` CLI. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: one `GLOSSARY.md` + `docs/adr/` at repo root. See `docs/agents/domain.md`.

## Git workflow

- No worktrees: work in the main checkout.
- Commit straight to `main`; no feature branches.
- Exception: long-lived `dev` branch deploys the PIN-gated preview at `sprunki-vr-dev.vercel.app`. Merge `main` into it (or push to it) to update the preview.
- Push directly to `origin/main`; no pull requests.
- Before every push, run `npm test` and `npm run build`; push only if both pass. Pushing to `main` deploys to production (Vercel).
