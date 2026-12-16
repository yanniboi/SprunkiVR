# Audio and timing

| Setting | Tempo | Phrase | Notes |
| --- | --- | --- | --- |
| Phase 1 | 200 BPM | 16 beats = 4.8 s | Two takes alternate; joined into a 9.6 s buffer |
| Phase 2 | 140 BPM | 16 beats ≈ 6.86 s | Separate bank in `public/phase2` |
| Dinosaur Jam | synthesised | worker-rendered | Calls / Music / Blend modes |
| Custom voice | Phase 1 grid | 64 half-beat steps | Rendered from the performer's own takes |

## Rules

- Web Audio clock is master. Display, movement and arcade choruses read it.
- First voice starts as soon as loaded. Later voices queue for the next phrase.
- Stage holds 7 voices. Mute keeps timing. Emptying the stage resets the clock.
- Decoded loops cached for up to 10 performers, priority to playing/queued.
- Blaster/Hop: an entrant gets ≥1 full phrase, then drops out on a bar line ([chorus.mjs](../../src/arcade/chorus.mjs)).
- Hop enemies: per-runner proximity mix, silent at 11.6 m.
- No `public/band/available` → fallback to three built-in synth parts.
- Output device: [audio-output.ts](../../src/audio-output.ts); never saved or shared; mic never requested.

## Custom voices

- A performer plays its WAV loop or, if set, a custom voice: Instrument (recorded slices of its own takes) + Score (notes on 64 half-beat steps, MIDI pitch or drum lane).
- Each note plays the slice nearest its pitch, re-pitched to fit. `lead` keeps a pluck's early attack ahead of the beat.
- Gated instruments: a note sounds for its length. With `hold`, after `pluck` seconds of its own recording it crossfades into a seamless loop of one steady slice (re-pitched, level-matched, fading by `decay`), so every pitch can sustain evenly. Non-gated instruments ring out; length is ignored.
- Each default score is a transcription of the WAV. `npm test` checks every default stays above 0.95 loudness-envelope correlation with its recording (Sky 0.97, Oren 1.00). Default lengths are tuned to how long each note rings in the recording.
- Rendered to the same two-phrase buffer as a WAV pair, so clock, queueing, mute and energy work unchanged. Notes past either end wrap round.
- Switching or editing swaps the loop on the next phrase boundary without restarting the clock. The latest of several quick edits wins.
- Dev sites show a **Voices** button on the stage: WAV / Custom per performer, and **Edit** for the score grid (click to add or remove, drag for length, Undo, Reset to WAV copy, Copy score as JSON). Choices and edits are saved in this browser only (`sprunkivr.voices.1`, `sprunkivr.scores.1`), not shared in multiplayer.
- To make an edit the default, paste the copied JSON into [custom.mjs](../../src/voices/custom.mjs).
- Phase 2, Dinosaur Jam and the portable synth bank ignore custom voices. Costume choreography still follows the WAV timing.
- Listen without the game: `node scripts/render-voice.mjs sky out.wav --with-wav` (custom ×2, then WAV ×2, plus a match score).
- Browser check: `npm run test:voices` (set `CHROME=/usr/bin/chromium` without Google Chrome).

## Code

- [music.ts](../../src/music.ts): `Band`, scheduling, envelopes
- [mix.mjs](../../src/mix.mjs): placement logic, cue retention
- [voices/](../../src/voices/): `score.mjs` format, `render.mjs` renderer, `custom.mjs` voices + saved choices, `panel.ts` dev toggle, `editor.ts` score grid
- [choreography.mjs](../../src/characters/choreography.mjs): Scratch costume timing to note onsets
- [dino-audio.mjs](../../src/dino-audio.mjs) + [dino-worker.mjs](../../src/dino-worker.mjs)
- Simon voice: [greeting.ts](../../src/characters/actions/greeting.ts) (formant toy voice, fixed lines only)

## Output device

Open the **headphones** button on the game menu before entering VR. Tap **Choose device** if your browser offers it, or select an available output from the list. **Test sound** plays a short chime and respects Mute. The selection applies to all games in the tab until you reload or choose **System default**. The game never saves or shares device names or IDs.

Use HTTPS or localhost for the [browser’s output picker](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/selectAudioOutput). Desktop Firefox supports it. The game keeps microphone access blocked, so Chrome may only show **System default**. On Mac, choose your headphones in [System Settings → Sound → Output](https://support.apple.com/en-gb/guide/mac-help/mchlp2256/mac).
