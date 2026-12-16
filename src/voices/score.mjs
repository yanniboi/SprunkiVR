// A Score is what a performer plays; an Instrument is how it sounds.
// Steps are half beats: 32 per phrase, 64 across the two-phrase loop.
export const stepsPerPhrase = 32
export const steps = stepsPerPhrase * 2

/**
 * @typedef {{ step: number, len: number, pitch?: number, lane?: number, vel?: number }} Note
 * pitch is a MIDI note number for pitched voices; lane picks a drum sound.
 * @typedef {{ notes: Note[] }} Score
 * @typedef {{ take: number, start: number, length: number, root?: number, gain?: number, release?: number }} Slice
 * A slice of one of the performer's own recorded takes, in seconds. root is its
 * MIDI pitch; a note at root plays the slice at its recorded speed.
 * @typedef {Slice & { kind: 'sample', gate?: boolean }} SampleInstrument
 * gate: true cuts each note at its length; otherwise the slice rings out.
 * @typedef {{ kind: 'drums', lanes: Slice[], gain?: number }} DrumInstrument
 * @typedef {{ instrument: SampleInstrument | DrumInstrument, score: Score }} Voice
 */

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x))

/** Drop malformed notes and snap the rest to the grid, so saved edits can't break playback. */
export function normaliseScore(score) {
  const notes = Array.isArray(score?.notes) ? score.notes : []
  return {
    notes: notes
      .filter((n) => n && Number.isFinite(n.step) && n.step >= 0 && n.step < steps)
      .map((n) => {
        const note = { step: Math.round(n.step), len: clamp(Math.round(n.len) || 1, 1, steps) }
        if (Number.isFinite(n.pitch)) note.pitch = clamp(Math.round(n.pitch), 0, 127)
        if (Number.isFinite(n.lane)) note.lane = clamp(Math.round(n.lane), 0, 15)
        if (Number.isFinite(n.vel)) note.vel = clamp(n.vel, 0, 1)
        return note
      })
      .sort((a, b) => a.step - b.step),
  }
}
