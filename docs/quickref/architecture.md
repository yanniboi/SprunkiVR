# Architecture

Single-page Vite + TypeScript app. Three.js (`super-three`) renders, WebXR handles headset, Web Audio owns time. Serverless functions only for multiplayer and the dev PIN.

## Runtime flow

```
index.html → src/main.ts
  ├─ runtime.ts      one WebGLRenderer, one animation loop, player rig + camera
  ├─ tracking.ts     XR session, target rays, hands/controllers, lost poses
  ├─ view.ts         moves player rig (sticks, WASD, recenter)
  ├─ music.ts        Band: decodes loops, schedules on Web Audio clock
  ├─ mix.mjs         pure stage logic: place / swap / bench / clear
  ├─ tray.ts, performer.ts, timer.ts   mixer UI in 3D
  ├─ meadow.ts, nightscape.ts, moonlight.ts   scenery (Phase 1 / Phase 2 / dino night)
  ├─ visitors.ts + stroll.mjs   silent meadow roaming + chats
  ├─ physics.mjs     throws, bounces, gravity (never moves head or music clock)
  ├─ library.ts      game picker covers
  ├─ album.ts        cards UI
  ├─ arcade/index.ts game router → blaster / hop / simon / city (+ duo for 2P)
  └─ social/         profiles, lobby, link, shared stage
```

## Key principles

- **One loop, one renderer.** Every mode renders through `runtime.ts`; games only add to the scene and handle their own hit tests.
- **Audio clock is master.** Visuals read the Web Audio time; new voices start on phrase boundaries.
- **Same coords for all inputs.** Desktop, touch, controller ray and hand pinch hit the same 3D targets.
- **Stable numeric IDs.** Pack slots, Simon clip IDs, city building types are array positions used in saves and network packets. Append only.
- **Host-authoritative multiplayer.** Host simulates; guest sends controls; [protocol.mjs](../../src/social/protocol.mjs) validates a closed packet set.
- **Millimetre models, metre world.** Rigs are sculpted in mm and baked to few draws per joint (`cel.ts`, `sculpt.ts`, `shape.ts`).

## Characters

- Data: `characters/catalog.mjs` (Sprunki IDs, parts, relationships), `dinosaurs.mjs`, `packs.mjs` (slot order, card text).
- Rigs: `models.ts` (Phase 1), `phase.ts` (Phase 2), `dinosaur.ts`, `friends.ts`, `computer.ts`, `meteor.ts`.
- Factory API: `characters/index.ts` → `createSprunki`, `createHero`, `createCompanion`, `createFigure`, `iconURL`, `soundURL`.
- Simon actions: `characters/actions/` → `createPerformer(group, id).sample(clip, t, now)`; catalogue in `catalog.json`.

## Server side

| File | Role |
| --- | --- |
| `api/room.js` | Invitation create/join/accept; issues relay tickets |
| `api/relay.js` | WebSocket relay via Redis Pub/Sub |
| `server/invitations.mjs`, `redis.mjs`, `relay.mjs` | Shared logic |
| `server/local.mjs` | Vite plugin: local invitations via temp files |
| `middleware.js` + `server/preview-access.mjs` | Dev PIN gate |

See [multiplayer](multiplayer.md), [file-map](file-map.md).

## Rendering notes

[The runtime](../../src/runtime.ts) owns the Three.js renderer and one animation loop. [Tracking](../../src/tracking.ts) handles WebXR rays, hands, controllers and lost poses for every mode. Music stays on the Web Audio clock. Decoded loops are cached for up to ten performers, giving priority to anyone playing or waiting to join. The art and rigs remain local to the page.

`npm run test:render` counts WebGL submissions and triangles over ten stereo frames in the Quest 3 emulator. Compare the same stage line-up with the same build settings. This measures work submitted to the renderer. Check frame pacing, comfort and hand tracking on a physical Quest as well.

The animated eyes in Phase 1 use one curved surface per eye. Each pupil and lid is drawn on that surface so the colours stay together when the viewer moves. In Phase 2 the pupil, white and rim meet along shared edges. `npm run test:motion` checks both eye positions and six moving poses for every performer. It compares a 24-bit depth buffer with a 16-bit stress test to catch stripes caused by nearly overlapping surfaces. For a physical check, put Oren, Gray and Simon in the middle, let them sing and look slowly across the row. Repeat with Phase 2 enabled and Mr Black on a pad.

Phase 2 uses steady lighting and a stationary VR backdrop. `npm run test:night` checks that the backdrop stays still, compares the middle of all 20 animated faces with the scenery visible and hidden from two eye positions, and checks that J and E return to their usual expressions. To save a preview, set `ARCADE_PREVIEW` to an existing output directory.

Phase 1 alternates two 16-beat phrases at 200 BPM. The game joins each pair into a 9.6-second buffer. Web Audio schedules each voice at the correct phrase offset and drives the display and movement. The 3D poses interpret the supplied costumes. Oren, Gray, Simon and the computer use timed sequences. Other rigs animate features such as the cymbal, bucket, flowers and visor from the recorded accents and beat.
