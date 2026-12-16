# Deploy

**Push to `main` = production deploy (Vercel).** Run `npm test && npm run build` first.

## Vercel

- Preset Vite, build `npm run build`, output `dist`.
- `dist` alone = solo games only. Multiplayer needs the API functions + Redis.
- Enable Fluid compute (WebSockets).

## Env vars (server-only, never `VITE_*`)

| Var | Scope | Purpose |
| --- | --- | --- |
| `REDIS_URL` | Prod + Preview (separate DBs) | Invitations, tickets, Pub/Sub, PIN rate limit. Prefer `rediss://`. |
| `SPRUNKI_PREVIEW_PASSWORD` | Preview, sensitive | 4-digit dev PIN |
| `SPRUNKI_PREVIEW_SIGNING_KEY` | Preview, sensitive | ≥32-char cookie signing key |

Redeploy after changing env. No Redis → hosted multiplayer off, solo fine.

## Headers ([vercel.json](../../vercel.json))

- CSP: everything `'self'`, no framing, `img-src` allows `data:`.
- Permissions-Policy: `xr-spatial-tracking` + `fullscreen` self; camera, mic, geolocation off.
- `nosniff`, `no-referrer`. `dev.sprunkivr.org` gets `X-Robots-Tag: noindex`.
- Local preview servers reuse these headers.

## Costs

Vercel WebSockets have function time limits + compute/transfer usage. Redis usage may cost. Check limits before wider audience.

## Details

Deploy the repository root with the Vite preset, `npm run build` and output directory `dist`. The checkout includes all the icons and sounds, which are accessible to site visitors. Open the site's HTTPS address directly in Quest Browser for VR. Uploading `dist` alone supports solo games only.

The hosted game requires a relay. Before deploying multiplayer, enable Fluid compute and connect a Redis service supporting TCP, transactions and Pub/Sub, such as [Redis Cloud on Vercel](https://vercel.com/marketplace/redis). Configure the server-only `REDIS_URL` for the deployment, preferably a TLS connection (`rediss://`). Keep credentials out of source, browser settings and `VITE_*` variables. Use separate databases for previews and production. Redeploy after changing the environment. Without the store, hosted multiplayer is unavailable and solo games still run.

[Room approval](../../api/room.js) checks the request origin, operation, allowed fields and 16,000-byte payload limit before contacting the invitation store. It issues two private, role-specific relay tickets. [The relay](../../api/relay.js) uses same-origin secure WebSockets and Redis Pub/Sub so two Vercel instances can relay a game. Players connect to the service and do not exchange network addresses. The hosting provider sees connections and the relay processes game data. Redis stores expiring invitations and ticket records. Live game packets are published without saving a game history. Tickets expire after two hours. [Vercel WebSockets](https://vercel.com/docs/functions/websockets) have a function time limit and incur compute and transfer usage. Redis usage can also cost money. Check the service limits before opening the game to a wider audience.

For home play, open the Mac server by private IPv4 address or its local hostname on trusted Wi-Fi. The [Vite plugin](../../server/local.mjs) shares temporary invitation files between local servers for the same Mac user. Local and hosted codes are separate. Loopback, private IPv4 and `local.sprunkivr.org` on ports 4173, 4443 or 5173 use a direct WebRTC data channel, which can disclose network addresses to the other player. The Vercel sites always require the relay even on home Wi-Fi.

The host runs the shared simulation. The game has no voice, video or text chat. One letter is a label anyone can choose. Confirm who is joining before you accept. Both browsers and the hosted relay check the [game protocol](../../src/social/protocol.mjs). They drop malformed data and close the connection after three invalid packets in ten seconds, or immediately for excessive traffic or oversized messages.

The local preview servers and Vercel use the headers in [vercel.json](../../vercel.json). The [content security policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) restricts scripts, audio and connections to the same origin and disallows framing. The permissions policy permits [WebXR tracking](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy/xr-spatial-tracking) and fullscreen on the same origin and disables camera, microphone and geolocation APIs. The Vite development server uses its own hot reload connection.
