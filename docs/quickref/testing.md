# Testing

Browser tests use Playwright + Google Chrome against a fresh build and local preview. Quest is emulated with IWER.

| Command | Covers |
| --- | --- |
| `npm test` | Node unit tests: mix, physics, packs, protocol, saves, city goals, commands, etc. |
| `npm run build` | Type check + bundle |
| `test:browser` (`-- --standalone`) | Assets, clock, drag/drop, visitors, fullscreen, shuffle, mute, trigger/pinch |
| `test:arcade` | Maths prompt, Mr Black, all 20 voices, heroes, game switching, city edits/rides |
| `test:round-end` | Game over / win card |
| `test:simon` | Portrait check, Simon play, dev gallery |
| `test:hosts` | Preview PIN + hostname behaviour |
| `test:audio` | Output device picker |
| `test:touch` | Multi-touch, cancel, rotation, city rides |
| `test:city` | World, camera, visitors, interiors, draw-call cost |
| `test:multiplayer` | Two Chrome sessions: invites, handoffs, both arcade games |
| `test:relay` | Hosted relay with disposable Redis (needs Docker, `redis:7`) |
| `test:render` | WebGL draws/triangles over 10 stereo frames |
| `test:motion` | Eye/pose depth stripes, 24 vs 16-bit depth |
| `test:night` | Phase 2 backdrop stability, faces |
| `test:dino` | Dinosaur Jam |
| `test:packs` | Pack switching |
| `test:rescue` | Hop rescue + proximity audio |

## Env

| Var | Use |
| --- | --- |
| `SPRUNKI_TEST_LAN=<ip>` | Run multiplayer against Wi-Fi servers |
| `ARCADE_PREVIEW=<dir>` | Save screenshots (also `DINO_`, `XR_`, `HOST_`, `GUEST_PREVIEW`) |

## Device checks

`node tests/tablet.mjs "http://<ip>:4173/"` for tablet touch + Quest link. Emulator does not cover fit, real hand tracking, audio or frame pacing: check on a physical Quest.

## Details

`npm run test:city` also compares draw calls for the nine-district starter layout with the same layout after paving every spare plot. It checks that repeated road shapes share GPU submissions. This test measures a single camera view and leaves headset frame timing to a device check. To regenerate just the City cover from the shared models, run `node scripts/arcade-portraits.mjs --city-only`.

For a local relay check, run `npm run test:relay` after building, with Chrome, Docker and the `redis:7` image available. It starts a disposable localhost database and runs two browser clients against separate preview servers with WebRTC disabled.

The multiplayer test opens two isolated Chrome sessions and verifies cookie reloads and profile switching, rejection and approval, handoffs in both directions, both arcade games, cancelling a maths check and recovering the solo mix. A second session pairs a simulated Quest controller with an on-screen player. With both Wi-Fi servers running, run `SPRUNKI_TEST_LAN="$(ipconfig getifaddr en0)" npm run test:multiplayer` to use the Quest and tablet addresses on the Mac. This mode accepts the temporary certificate for the local test. Check the physical devices separately.

`npm run test:touch` checks movement with a second finger, cancellation, rotation and city rides. The browser tests use Playwright, the latest build and a separate local preview. They check the assets, clock, drag and drop, silent visitors, full screen, shuffle, mute and emulated trigger and pinch input. The arcade tests cover the maths prompt, Mr Black, all 20 voices, both heroes, game switching, city edits and first-person rides, including Quest controller interactions. Three.js can log a resize warning while leaving simulated VR. To check tablet touch, rotation and the Quest link with the Wi-Fi server running, use the following on the Mac.

```sh
node tests/tablet.mjs "http://$(ipconfig getifaddr en0):4173/"
```
