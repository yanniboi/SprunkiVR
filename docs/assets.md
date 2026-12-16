# Assets and cast code

| Path | Contents |
| --- | --- |
| `public/band/` | Phase 1: `<slot>-a/b/c.svg` (ready/held/in use) + 2 WAV takes each; `available` flag |
| `public/phase2/` | Phase 2: Mr Black icons, 3 costume SVGs per performer, 40 audio files |
| `public/covers/` | Picker covers (generated) |
| `public/{sprunkis,dinosaurs}[-night].webp` | Portrait sheets (generated) |

Source art/audio: **Incredibox – Sprunki** Scratch project by NyankoBfLol (credits @craftyvision, @IncrediFedor1825). 3D models, code and scenery are SprunkiVR's. Assets are publicly served.

Refresh: `SCRATCH_DIR=<dir with project.json> node scripts/import-band.mjs`.

## Assets and timing

The 19 Phase 1 performers in `src/characters/catalog.mjs` use the supplied **Incredibox – Sprunki** project by NyankoBfLol. The original project credits @craftyvision and @IncrediFedor1825 for additional modding resources. The icon and sound files retain their source artwork and audio. The 3D models, interaction code and meadow are part of SprunkiVR.

`public/band` includes three icon states and two phrases per performer, 57 SVGs and 38 WAVs in total. Names use the zero-based roster index. The `available` file signals that the bank is installed. Without that file the game falls back to three built-in synth parts. To refresh the files from an extraction, set `SCRATCH_DIR` to the directory containing `project.json` and run `node scripts/import-band.mjs`. The default is `../extracted`.

`public/phase2` includes Mr Black’s three icon states, three costume slots per performer and 40 audio files. The costume SVGs are visual references. Mr. Fun Computer also uses the screen area of his idle SVG on the 3D monitor when waiting in Phase 2. The stage, Blaster and Meadow Hop use articulated 3D models built in `src/characters/phase.ts`. They move to the beat and each voice’s recorded accents. The darker scenery in `src/nightscape.ts` replaces the stage, meadow and walking path, leaving the drop positions intact. Vanilla Phase 2 uses 16-beat phrases at 140 BPM, about 6.86 seconds per phrase. The import script refreshes both banks.

## Reusing the cast

The [character guide](characters/README.md) links to 23 profiles with personalities, relationships, source links and ideas for future games. [The catalogue](../src/characters/catalog.mjs) supplies stable IDs, names, musical parts, relationships and file lookups. Import it directly in Node tests and build scripts. Games can import the same data and the model factories from [src/characters/index.ts](../src/characters/index.ts).

```ts
import { createSprunki, createHero, createCompanion, createFigure, iconURL, soundURL } from './characters'

const singer = createSprunki('pinki', 1)
const hero = createHero('E')
const rex = createCompanion()
scene.add(singer.root, hero.root, rex.root, createFigure('oren'))
// Each frame, pass time in seconds, then vocal energy or signed walking stride.
singer.animate(seconds, energy, inVR)
hero.animate(seconds, stride, focused, talking, worried)
rex.animate(seconds, stride)
```

Use a fresh rig for each animated actor. `createFigure` returns a lightweight, fixed pose that shares geometry across copies. Change its transform freely and treat the materials as shared. Use `iconURL('oren', 'a')` for a ready tile and `soundURL('oren', 0, true)` for the first night take. The other tile states are `b` for held and `c` for in use. Mr Black requires phase 2 for both model and sound.

The [shared gestures](../src/characters/actions/gestures.ts) drive waving, clapping, dancing and cheering in Simon Says, the meadow and the city. For a crowd, attach `crowdGestures(body, color, id)` to a fresh figure or a dedicated group. Pass the move name and progress from 0 to 1 to the returned function. Call it with no arguments to reset. Each figure keeps its own hands. Wide characters have extra clearance. Face-specific props such as the tongue still need a matching mouth on the model.
