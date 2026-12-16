# Audio and timing

| Setting | Tempo | Phrase | Notes |
| --- | --- | --- | --- |
| Phase 1 | 200 BPM | 16 beats = 4.8 s | Two takes alternate; joined into a 9.6 s buffer |
| Phase 2 | 140 BPM | 16 beats ≈ 6.86 s | Separate bank in `public/phase2` |
| Dinosaur Jam | synthesised | worker-rendered | Calls / Music / Blend modes |

## Rules

- Web Audio clock is master. Display, movement and arcade choruses read it.
- First voice starts as soon as loaded. Later voices queue for the next phrase.
- Stage holds 7 voices. Mute keeps timing. Emptying the stage resets the clock.
- Decoded loops cached for up to 10 performers, priority to playing/queued.
- Blaster/Hop: an entrant gets ≥1 full phrase, then drops out on a bar line ([chorus.mjs](../../src/arcade/chorus.mjs)).
- Hop enemies: per-runner proximity mix, silent at 11.6 m.
- No `public/band/available` → fallback to three built-in synth parts.
- Output device: [audio-output.ts](../../src/audio-output.ts); never saved or shared; mic never requested.

## Code

- [music.ts](../../src/music.ts): `Band`, scheduling, envelopes
- [mix.mjs](../../src/mix.mjs): placement logic, cue retention
- [choreography.mjs](../../src/characters/choreography.mjs): Scratch costume timing to note onsets
- [dino-audio.mjs](../../src/dino-audio.mjs) + [dino-worker.mjs](../../src/dino-worker.mjs)
- Simon voice: [greeting.ts](../../src/characters/actions/greeting.ts) (formant toy voice, fixed lines only)

## Output device

Open the **headphones** button on the game menu before entering VR. Tap **Choose device** if your browser offers it, or select an available output from the list. **Test sound** plays a short chime and respects Mute. The selection applies to all games in the tab until you reload or choose **System default**. The game never saves or shares device names or IDs.

Use HTTPS or localhost for the [browser’s output picker](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/selectAudioOutput). Desktop Firefox supports it. The game keeps microphone access blocked, so Chrome may only show **System default**. On Mac, choose your headphones in [System Settings → Sound → Output](https://support.apple.com/en-gb/guide/mac-help/mchlp2256/mac).
