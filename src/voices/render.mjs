import { stepsPerPhrase, normaliseScore } from './score.mjs'

/**
 * Render a voice into a two-phrase loop, the same shape as a joined WAV pair.
 * takes: the performer's decoded recordings, each an array of channels at sampleRate.
 * Notes that run past the end wrap to the start, so the loop seam stays continuous.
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
  const stepSeconds = duration / stepsPerPhrase
  for (const note of normaliseScore(voice.score).notes) {
    const drums = instrument.kind === 'drums'
    const slice = drums ? instrument.lanes[note.lane ?? 0] : instrument
    const source = slice && takes[slice.take]
    if (!source) continue
    const rate = drums || slice.root == null || note.pitch == null ? 1 : 2 ** ((note.pitch - slice.root) / 12)
    const first = Math.round(slice.start * sampleRate)
    const available = Math.min(Math.round(slice.length * sampleRate), source[0].length - first)
    let count = Math.floor(available / rate)
    if (!drums && instrument.gate) count = Math.min(count, Math.round(note.len * stepSeconds * sampleRate))
    count = Math.min(count, length)
    if (count <= 0) continue
    const attack = 0.003 * sampleRate
    const release = Math.min(count, (slice.release ?? 0.02) * sampleRate)
    const gain = (slice.gain ?? 1) * (drums ? (instrument.gain ?? 1) : 1) * (note.vel ?? 1)
    const begin = Math.round(note.step * stepSeconds * sampleRate)
    for (let c = 0; c < channels; c++) {
      const from = source[c % source.length]
      const to = out[c]
      for (let j = 0; j < count; j++) {
        const pos = first + j * rate
        const i = Math.floor(pos)
        const frac = pos - i
        const sample = from[i] + frac * ((from[i + 1] ?? from[i]) - from[i])
        const env = Math.min(1, j / attack, (count - 1 - j) / release)
        to[(begin + j) % length] += sample * env * gain
      }
    }
  }
  return out
}
