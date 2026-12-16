import { normaliseScore } from './score.mjs'

// Custom voices for Phase 1 performers, keyed by permanent character id.
// A performer without an entry can only play its recorded WAV loop.
// Each default score is a transcription of the WAV, so switching to Custom
// with no edits should sound close to the recording.

const note = (step, len, pitch, vel) => (vel ? { step, len, pitch, vel } : { step, len, pitch })

/** @type {Record<string, import('./score.mjs').Voice>} */
export const customVoices = {
  // Oren's kick. Both takes are identical and every hit is the same sample, so
  // one lane cut from beat 3 (0.9 s) replays the whole loop. Rhythm only.
  oren: {
    instrument: {
      kind: 'drums',
      lanes: [{ name: 'Kick', take: 0, start: 0.9, length: 0.5, lead: 0.03 }],
    },
    score: {
      notes: [0, 6, 10, 16, 22, 26, 30].flatMap((step) => [step, step + 32]).map((step) => ({ step, len: 1, lane: 0 })),
    },
  },
  // Sky's music box. One recorded pluck per pitch; plucks land ~25 ms before the beat.
  // A note sounds for its length: after its own pluck it carries on with a loop
  // of the held, tremolo C#5 from take 2, re-pitched and fading gently.
  sky: {
    instrument: {
      kind: 'sample',
      gate: true,
      release: 0.08,
      hold: { slice: 5, from: 0.45, to: 1.05, pluck: 0.35, decay: 0.8 },
      slices: [
        { take: 0, start: 1.8, length: 0.27, lead: 0.03, root: 79 },
        { take: 0, start: 2.1, length: 0.27, lead: 0.03, root: 81 },
        { take: 0, start: 2.4, length: 1.17, lead: 0.03, root: 76 },
        { take: 0, start: 3.6, length: 0.57, lead: 0.03, root: 74 },
        { take: 1, start: 3.6, length: 0.57, lead: 0.03, root: 71 },
        { take: 1, start: 2.4, length: 1.17, lead: 0.03, root: 73 },
      ],
    },
    score: {
      notes: [
        // Take 1: E5 · G5 A5 E5 · D5 · B4 D5. Lengths are how long each note rings.
        note(0, 3, 76),
        note(12, 2, 79),
        note(14, 2, 81),
        note(16, 3, 76),
        note(24, 4, 74),
        note(28, 4, 71),
        note(30, 2, 74),
        // Take 2: E5 · E5 D5 C#5 · B4 · B4 D5. The C#5 is held.
        note(32, 2, 76, 0.5),
        note(44, 2, 76, 0.55),
        note(46, 2, 74),
        note(48, 8, 73),
        note(56, 4, 71),
        note(60, 2, 71, 0.6),
        note(62, 2, 74),
      ],
    },
  },
}

const chosenKey = 'sprunkivr.voices.1'
const scoresKey = 'sprunkivr.scores.1'

function read(storage, key, fallback) {
  try {
    return JSON.parse(storage().getItem(key) ?? 'null') ?? fallback
  } catch {
    return fallback
  }
}
function write(storage, key, value) {
  try {
    storage().setItem(key, JSON.stringify(value))
  } catch {
    /* Private browsing: keep the change for this visit only. */
  }
}

/** Ids of performers set to play their custom voice. Local to this browser. */
export function loadCustomised(storage = () => localStorage) {
  const saved = read(storage, chosenKey, [])
  return new Set(Array.isArray(saved) ? saved.filter((id) => id in customVoices) : [])
}
export function saveCustomised(ids, storage = () => localStorage) {
  write(storage, chosenKey, [...ids])
}

/** Edited scores by performer id. A missing entry means the default transcription. */
export function loadScores(storage = () => localStorage) {
  const saved = read(storage, scoresKey, {})
  const scores = new Map()
  if (saved && typeof saved === 'object')
    for (const [id, score] of Object.entries(saved)) if (id in customVoices) scores.set(id, normaliseScore(score))
  return scores
}
export function saveScores(scores, storage = () => localStorage) {
  write(storage, scoresKey, Object.fromEntries(scores))
}
