# File map

## Root

| Path | What |
| --- | --- |
| `index.html` | App shell |
| `vite.config.mjs` | Vite config + local server plugin |
| `vercel.json` | Headers (CSP, permissions), local redirect |
| `middleware.js` | Dev PIN gate (Vercel) |
| `api/` | Vercel functions: `room.js`, `relay.js` |
| `server/` | Shared server code: invitations, Redis, relay, preview access, local plugin |
| `scripts/` | Asset import, portrait generation, Quest/local HTTPS server |
| `tests/` | `*.test.mjs` unit (Node), other `.mjs` browser (Playwright) |
| `public/` | Static art and audio |

## `src/`

| Path | What |
| --- | --- |
| `main.ts` | Entry; mixer wiring, menus, dialogs |
| `runtime.ts`, `tracking.ts`, `view.ts`, `hands.ts`, `emulator.ts` | Renderer, XR input, camera rig, gloves, dev emulator |
| `music.ts`, `mix.mjs`, `timer.ts` | Audio scheduling, stage logic, phrase clock UI |
| `tray.ts`, `tile.ts`, `performer.ts` | Mixer tiles and placed performers |
| `meadow.ts`, `nightscape.ts`, `moonlight.ts` | Scenery: day, Phase 2, dino night |
| `visitors.ts`, `stroll.mjs`, `physics.mjs` | Meadow roaming, chats, throws |
| `cel.ts`, `sculpt.ts`, `shape.ts` | Mesh baking/batching helpers |
| `library.ts`, `album.ts` | Game picker covers, card album |
| `audio-output.ts`, `fullscreen.ts` | Output device picker, fullscreen |
| `dino-audio.mjs`, `dino-worker.mjs` | Dinosaur synth (worker) |
| `style.css` | Global DOM styles |

### `src/arcade/`

| Prefix | Game |
| --- | --- |
| `index.ts`, `common.ts`, `duo.ts` | Router, shared types/camera, 2P host/guest sync |
| `blaster*`, `orbs.ts`, `chorus.mjs` | Sprunki Blaster |
| `hop*`, `rescue.ts` | Meadow Hop |
| `simon*`, `commands.mjs`, `missed.mjs` | Simon Says (+ parser, missed words) |
| `city*`, `town.mjs`, `districts.mjs`, `buildings.ts` | Sprunki City |
| `round-end*`, `round-card.ts`, `thumbstick*` | Game over card, touch stick |

### `src/characters/`

| Path | What |
| --- | --- |
| `catalog.mjs`, `dinosaurs.mjs`, `packs.mjs` | Cast data, slot order, cards |
| `index.ts`, `resources.ts` | Public factories |
| `models.ts`, `day.ts`, `face.ts`, `eyes.ts`, `expressions.ts`, `costumes.ts`, `oren.ts` | Phase 1 rigs |
| `phase.ts` | Phase 2 rigs |
| `dinosaur.ts`, `anatomy.ts`, `meteor.ts` | Dinosaur rigs |
| `friends.ts`, `computer.ts` | Heroes/companion, Mr Fun Computer |
| `choreography.mjs` | Scratch costume timing |
| `actions/` | Simon Says clips; `catalog.json` is the source of truth |

### `src/social/`

| Path | What |
| --- | --- |
| `saves.mjs` | Profile cookies, city save encoding |
| `lobby.ts` | Players/invite UI |
| `link.ts`, `transport.mjs` | Room API client, relay vs WebRTC |
| `protocol.mjs` | Packet validation |
| `stage.ts` | Shared mixer stage |

## `public/`

| Path | What |
| --- | --- |
| `band/` | Phase 1 icons (`<slot>-a/b/c.svg`) + WAVs; `available` flag |
| `phase2/` | Phase 2 icons/costumes + audio |
| `covers/` | Game picker covers |
| `sprunkis*.webp`, `dinosaurs*.webp` | Portrait sheets (day/night) |
