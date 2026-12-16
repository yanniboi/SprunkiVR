// Custom voices for Phase 1 performers, keyed by permanent character id.
// A performer without an entry can only play its recorded WAV loop.

/** @type {Record<string, import('./score.mjs').Voice>} */
export const customVoices = {
  // Sky's music box: one D5 pluck from the first take (beat 12), re-pitched to a new
  // G major pentatonic tune. Each note rings out like a real music box.
  sky: {
    instrument: { kind: 'sample', take: 0, start: 3.6, length: 0.6, root: 74, gain: 1.1, release: 0.06 },
    score: {
      notes: [
        // Phrase 1
        [0, 4, 79],
        [4, 4, 76],
        [8, 4, 74],
        [12, 2, 76],
        [14, 2, 79],
        [16, 8, 81],
        [24, 4, 79],
        [28, 4, 76],
        // Phrase 2
        [32, 4, 74],
        [36, 4, 71],
        [40, 4, 74],
        [44, 4, 76],
        [48, 6, 74],
        [54, 2, 71],
        [56, 4, 69],
        [60, 4, 67],
      ].map(([step, len, pitch]) => ({ step, len, pitch })),
    },
  },
}

const key = 'sprunkivr.voices.1'

/** Ids of performers set to play their custom voice. Local to this browser. */
export function loadCustomised(storage = () => localStorage) {
  try {
    const saved = JSON.parse(storage().getItem(key) ?? '[]')
    return new Set(Array.isArray(saved) ? saved.filter((id) => id in customVoices) : [])
  } catch {
    return new Set()
  }
}

export function saveCustomised(ids, storage = () => localStorage) {
  try {
    storage().setItem(key, JSON.stringify([...ids]))
  } catch {
    /* Private browsing: keep the choice for this visit only. */
  }
}
