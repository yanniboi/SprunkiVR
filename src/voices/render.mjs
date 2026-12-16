import { stepsPerPhrase, normaliseScore } from './score.mjs'

/** The recorded slice nearest in pitch, so recorded notes replay unchanged. */
export function nearestSlice(slices, pitch) {
  let best = slices[0]
  for (const slice of slices)
    if (Math.abs((slice.root ?? pitch) - pitch) < Math.abs((best.root ?? pitch) - pitch)) best = slice
  return best
}

const read = (from, pos) => {
  const i = Math.floor(pos)
  const a = from[i] ?? 0
  return a + (pos - i) * ((from[i + 1] ?? a) - a)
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
  const fade = Math.round(0.03 * sampleRate)
  const hold = !drums && instrument.gate ? holdLoop(instrument, takes, sampleRate) : undefined

  for (const note of normaliseScore(voice.score).notes) {
    const slice = drums ? instrument.lanes[note.lane ?? 0] : nearestSlice(instrument.slices, note.pitch ?? 0)
    const source = slice && takes[slice.take]
    if (!source) continue
    const pitchRate = (s) => (drums || s.root == null || note.pitch == null ? 1 : 2 ** ((note.pitch - s.root) / 12))
    const rate = pitchRate(slice)
    // lead: recorded audio before the beat (the pluck's attack), played early by the same amount.
    const lead = slice.lead ?? 0
    const first = Math.round((slice.start - lead) * sampleRate)
    const onset = (lead * sampleRate) / rate // output samples from note start to the beat
    const available = Math.min(Math.round((slice.length + lead) * sampleRate), source[0].length - first)
    let count = Math.floor(available / rate)
    let total = count
    // gate: the note sounds for its length (plus its lead), then releases.
    if (!drums && instrument.gate) total = Math.round(onset + note.len * stepSeconds * sampleRate)
    total = Math.min(total, length)

    // Hold: after its own pluck, a gated note crossfades into the sustain loop,
    // re-pitched and level-matched, for as long as the note lasts.
    let handover = Infinity
    let match = 0
    if (hold) {
      handover = Math.min(Math.round(onset + hold.pluck * sampleRate), count - fade)
      if (total > handover + fade && handover > fade) {
        let own = 0
        for (let j = handover - fade; j < handover; j++) own += read(source[0], first + j * rate) ** 2
        match = Math.sqrt(own / fade) / hold.level
        count = handover + fade
      } else handover = Infinity
    }
    count = Math.min(count, total)
    if (total <= 0) continue

    const attack = lead ? 1 : 0.003 * sampleRate
    const release = Math.min(total, (slice.release ?? instrument.release ?? 0.02) * sampleRate)
    const gain = (slice.gain ?? 1) * (instrument.gain ?? 1) * (note.vel ?? 1)
    const begin = Math.round((note.step * stepSeconds - lead) * sampleRate)
    const holdRate = hold && note.pitch != null ? 2 ** ((note.pitch - hold.root) / 12) : 1
    for (let c = 0; c < channels; c++) {
      const from = source[c % source.length]
      const loop = hold && handover < total ? hold.at(c) : undefined
      const to = out[c]
      for (let j = 0; j < total; j++) {
        const into = j - handover
        const own = j < count ? (into > 0 ? 1 - into / fade : 1) : 0
        let sample = own > 0 ? own * read(from, first + j * rate) : 0
        if (loop && into > 0)
          sample += (1 - Math.max(0, own)) * match * loop(into * holdRate) * Math.exp(-into / hold.decay)
        const env = Math.min(1, j / attack, (total - 1 - j) / release)
        to[(((begin + j) % length) + length) % length] += sample * env * gain
      }
    }
  }
  return out
}

/**
 * A seamless loop over the steady part of one slice, for held notes.
 * instrument.hold: { slice, from, to, pluck, decay } in seconds; from/to are
 * offsets into that slice, pluck is how long a note's own recording plays first.
 */
function holdLoop(instrument, takes, sampleRate) {
  const spec = instrument.hold
  const slice = spec && instrument.slices[spec.slice]
  const source = slice && takes[slice.take]
  if (!source) return undefined
  const start = (slice.start + spec.from) * sampleRate
  const span = (spec.to - spec.from) * sampleRate
  const cross = Math.min(0.06 * sampleRate, span / 3)
  let sum = 0
  for (let i = 0; i < span; i++) sum += read(source[0], start + i) ** 2
  // Each pass fades into the audio just before the loop, so the wrap has no seam.
  const at = (c) => {
    const from = source[c % source.length]
    return (position) => {
      const m = position % span
      const v = read(from, start + m)
      if (m < span - cross) return v
      const w = (m - (span - cross)) / cross
      return (1 - w) * v + w * read(from, start + m - span)
    }
  }
  return {
    at,
    root: slice.root ?? 60,
    level: Math.sqrt(sum / span) || 1,
    pluck: spec.pluck ?? 0.25,
    decay: (spec.decay ?? 2) * sampleRate,
  }
}
