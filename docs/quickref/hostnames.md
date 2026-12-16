# Hostnames

| Host | What | Gate |
| --- | --- | --- |
| `sprunkivr.org` | Production game picker | none |
| `www.sprunkivr.org` | Redirects to apex | none |
| `dev.sprunkivr.org` | Preview branch build (README names `codex/city-world`) | 4-digit PIN, `noindex` |
| `sprunki-vr-dev.vercel.app` | Fork's dev preview: `dev` branch | 4-digit PIN, `noindex` |
| `local.sprunkivr.org` | Temporary redirect to `https://192.168.0.250:4443` (Mac on home Wi-Fi) | none; reveals private IP |

## Dev PIN gate

- [middleware.js](../../middleware.js) → [server/preview-access.mjs](../../server/preview-access.mjs).
- Env (Preview, sensitive): `SPRUNKI_PREVIEW_PASSWORD` (4 digits), `SPRUNKI_PREVIEW_SIGNING_KEY` (≥32 chars). Redeploy after changing.
- Signed cookie lasts 7 days. Redis rate limit: 10 attempts/min per IP.
- Vercel deployment protection, if on, runs first.

## Local redirect

- Defined in [vercel.json](../../vercel.json) `redirects`. Reserve `192.168.0.250` on the router.
- Ports 4173 / 4443 / 5173 on loopback, private IPv4 or `local.sprunkivr.org` count as "local" → direct WebRTC multiplayer ([transport.mjs](../../src/social/transport.mjs)).

## Per-host state

Each hostname (and HTTP vs HTTPS address) has its own cookies, saves and Simon missed-word lists.

## Dev tools access

- Spell `sprunkidev` in **Players → Change name**, or Konami code (↑↑↓↓←→←→BA) on a picker tab.
- On `dev.sprunkivr.org` or `sprunki-vr-dev.vercel.app`, Dev tools are open by default: **Dev tools → Simon Says**.
