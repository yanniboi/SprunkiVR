import { stepsPerPhrase, normaliseScore } from './score.mjs'

/** The recorded slice nearest in pitch, so recorded notes replay unchanged. */
export function nearestSlice(slices, pitch) {
  let best = slices[0]
  for (const slice of slices)
    if (Math.abs((slice.root ?? pitch) - pitch) < Math.abs((best.root ?? pitch) - pitch)) best = slice
  return best
}

/**
 * Render a voice into a two-phrase loop, the same shape as a joined WAV pair.
 * takes: the performer's decoded recordings, each an array of channels at sampleRate.
 * Notes that run past either end wrap round, so the loop seam stays continuous.
 * @param {import('./score.mjs').Voice} voice
 * @param {Float32Array[][]} takes
 * @param {number} sampleRate
 * @param {number} duration one phrase in seconds
 */
export function renderVoice(voice, takes, sampleRate, duration) {
  const length = 2 * Math.round(duration * sampleRate)
  const channels = Math.max(1, ...takes.map((t) => t.length))
  const out = Array.from({ length: channels }, () => new Float32Array(length))
  const { instrument } = voice
  const drums = instrument.kind === 'drums'
  const stepSeconds = duration / stepsPerPhrase
  for (const note of normaliseScore(voice.score).notes) {
    const slice = drums ? instrument.lanes[note.lane ?? 0] : nearestSlice(instrument.slices, note.pitch ?? 0)
    const source = slice && takes[slice.take]
    if (!source) continue
    const rate = drums || slice.root == null || note.pitch == null ? 1 : 2 ** ((note.pitch - slice.root) / 12)
    // lead: recorded audio before the beat (the pluck's attack), played early by the same amount.
    const lead = slice.lead ?? 0
    const first = Math.round((slice.start - lead) * sampleRate)
    const available = Math.min(Math.round((slice.length + lead) * sampleRate), source[0].length - first)
    let count = Math.floor(available / rate)
    if (!drums && instrument.gate) count = Math.min(count, Math.round(note.len * stepSeconds * sampleRate))
    count = Math.min(count, length)
    if (count <= 0) continue
    const attack = lead ? 1 : 0.003 * sampleRate
    const release = Math.min(count, (slice.release ?? instrument.release ?? 0.02) * sampleRate)
    const gain = (slice.gain ?? 1) * (instrument.gain ?? 1) * (note.vel ?? 1)
    const begin = Math.round((note.step * stepSeconds - lead) * sampleRate)
    for (let c = 0; c < channels; c++) {
      const from = source[c % source.length]
      const to = out[c]
      for (let j = 0; j < count; j++) {
        const pos = first + j * rate
        const i = Math.floor(pos)
        const frac = pos - i
        const sample = from[i] + frac * ((from[i + 1] ?? from[i]) - from[i])
        const env = Math.min(1, j / attack, (count - 1 - j) / release)
        to[(((begin + j) % length) + length) % length] += sample * env * gain
      }
    }
  }
  return out
}
