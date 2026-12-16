# Commands

Node 22.12+. Run `npm ci` once.

## Servers

| Command | Serves | URL / port | Notes |
| --- | --- | --- | --- |
| `npm run dev` | source, live reload | http://127.0.0.1:5173 | `?quest=hands` / `?quest=controllers` for the IWER emulator |
| `npm run local` | source, live reload, HTTPS | https://local.sprunkivr.org or printed IP, :4443 | trusted Wi-Fi only; self-signed cert |
| `npm run quest` | production build, HTTPS | printed IP :4443 | builds first; self-signed cert (2 days) |
| `npm run tablet -- --host <ip>` | production build, HTTP | :4173 | builds first |
| `npm start` | production build | 127.0.0.1:4173 | |
| `npm run preview` | production build | Vite default | |

Run `local` and `quest` one at a time (same port). On the Mac, `ipconfig getifaddr en0` gives the Wi-Fi IP.

## Build and test

| Command | Does |
| --- | --- |
| `npm test` | Node unit tests (`tests/*.test.mjs`) |
| `npm run build` | `tsc --noEmit` + Vite build to `dist/` |
| `npm run test:*` | Browser tests, see [testing](testing.md) |

Required before every push to `main` (deploys prod): `npm test && npm run build`.

## Maintainer scripts

| Script | Does |
| --- | --- |
| `node scripts/import-band.mjs` | Refresh `public/band` + `public/phase2` from a Scratch extraction (`SCRATCH_DIR`, default `../extracted`) |
| `node scripts/dino-portraits.mjs` | Regenerate both packs' day/night WebP sheets + Dinosaur Jam cover (needs Chrome) |
| `node scripts/simon-portraits.mjs` | Regenerate Simon Says covers (`--check` verifies) |
| `node scripts/arcade-portraits.mjs` | Regenerate Hop/City covers (`--city-only`) |
| `node scripts/quest.mjs` | Backs `npm run quest` / `local` (`--dev`) |

## URL params

- `?game=vanilla`: skip the picker, open the mixer
- `?quest=hands|controllers`: dev-only Quest emulator
