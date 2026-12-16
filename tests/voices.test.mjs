import { test } from 'node:test'
import assert from 'node:assert/strict'
import { renderVoice, nearestSlice } from '../src/voices/render.mjs'
import { normaliseScore, steps, stepsPerPhrase } from '../src/voices/score.mjs'
import { customVoices, loadCustomised, saveCustomised, loadScores, saveScores } from '../src/voices/custom.mjs'
import { band, cast } from '../src/characters/catalog.mjs'
import { phrase, joinPhrases } from '../src/mix.mjs'
import { readWav, resample, likeness } from '../scripts/wav.mjs'
import { soundURL } from '../src/characters/catalog.mjs'

const rate = 8000
// A one-second take: a 100 Hz sine, so pitch can be measured by zero crossings.
const sine = Float32Array.from({ length: rate }, (_, i) => Math.sin((2 * Math.PI * 100 * i) / rate))
const takes = [[sine]]
const pitched = (notes, extra = {}, slice = {}) => ({
  instrument: { kind: 'sample', slices: [{ take: 0, start: 0, length: 0.5, root: 60, ...slice }], ...extra },
  score: { notes },
})
const firstSound = (data) => data.findIndex((x) => Math.abs(x) > 1e-4)
function crossings(data, from, count) {
  let n = 0
  for (let i = from + 1; i < from + count; i++) if (data[i - 1] < 0 && data[i] >= 0) n++
  return n
}

test('a rendered voice fills exactly two phrases', () => {
  const [left] = renderVoice(pitched([]), takes, rate, phrase)
  assert.equal(left.length, 2 * Math.round(phrase * rate))
  assert.ok(left.every((x) => x === 0))
})

test('notes start on their step', () => {
  const [left] = renderVoice(pitched([{ step: 6, len: 2, pitch: 60 }]), takes, rate, phrase)
  assert.equal(firstSound(left), Math.round((6 * phrase * rate) / stepsPerPhrase) + 1)
})

test('an octave up plays the slice twice as fast', () => {
  const span = 0.2 * rate
  const [root] = renderVoice(pitched([{ step: 0, len: 4, pitch: 60 }]), takes, rate, phrase)
  const [octave] = renderVoice(pitched([{ step: 0, len: 4, pitch: 72 }]), takes, rate, phrase)
  assert.equal(crossings(root, 100, span), 20)
  assert.equal(crossings(octave, 100, span), 40)
})

test('gate cuts a note at its length; otherwise the slice rings out', () => {
  const stepSamples = (phrase * rate) / stepsPerPhrase
  const ring = renderVoice(pitched([{ step: 0, len: 1, pitch: 60 }]), takes, rate, phrase)[0]
  const gated = renderVoice(pitched([{ step: 0, len: 1, pitch: 60 }], { gate: true }), takes, rate, phrase)[0]
  assert.ok(ring.slice(Math.round(stepSamples) + 1, Math.round(stepSamples * 2)).some((x) => Math.abs(x) > 0.1))
  assert.ok(gated.slice(Math.round(stepSamples) + 1).every((x) => x === 0))
})

test('notes past the end wrap to the start of the loop', () => {
  const [left] = renderVoice(pitched([{ step: steps - 1, len: 8, pitch: 60 }]), takes, rate, phrase)
  assert.ok(left.slice(0, 200).some((x) => Math.abs(x) > 0.1))
})

test('drums pick a lane and ignore pitch', () => {
  const click = Float32Array.from({ length: rate }, (_, i) => (i < 400 ? 1 : 0))
  const voice = {
    instrument: {
      kind: 'drums',
      lanes: [
        { take: 0, start: 0, length: 0.05 },
        { take: 1, start: 0, length: 0.05, gain: 0.5 },
      ],
    },
    score: { notes: [{ step: 0, len: 1, lane: 1, pitch: 90 }] },
  }
  const [left] = renderVoice(voice, [[sine], [click]], rate, phrase)
  assert.equal(left[200], 0.5)
  assert.equal(firstSound(left.subarray(500)), -1)
})

test('stereo takes keep both channels', () => {
  const quiet = sine.map((x) => x / 2)
  const out = renderVoice(pitched([{ step: 0, len: 4, pitch: 60 }]), [[sine, quiet]], rate, phrase)
  assert.equal(out.length, 2)
  assert.ok(Math.abs(out[1][100] * 2 - out[0][100]) < 1e-6)
})

test('malformed saved scores are cleaned, not played', () => {
  const { notes } = normaliseScore({
    notes: [{ step: 2.4, len: 0, pitch: 61.6 }, { step: -1, len: 1 }, { step: steps, len: 1 }, null, { step: 1, len: 1, vel: 3 }],
  })
  assert.deepEqual(notes, [
    { step: 1, len: 1, vel: 1 },
    { step: 2, len: 1, pitch: 62 },
  ])
})

test('custom voices belong to Phase 1 performers and stay inside their loop', () => {
  for (const [id, voice] of Object.entries(customVoices)) {
    assert.ok(cast.some((member) => member.id === id), id)
    assert.ok(band.some((member) => member.id === id))
    for (const note of voice.score.notes) assert.ok(note.step >= 0 && note.step < steps, id)
  }
})

test('saved choices keep only performers that have a custom voice', () => {
  const store = new Map()
  const storage = () => ({ getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) })
  saveCustomised(new Set(['sky', 'nobody']), storage)
  assert.deepEqual([...loadCustomised(storage)], ['sky'])
  store.set([...store.keys()][0], '{bad')
  assert.deepEqual([...loadCustomised(storage)], [])
})

test('each note plays the recorded slice nearest its pitch', () => {
  const slices = [{ root: 60 }, { root: 67 }, { root: 72 }]
  assert.equal(nearestSlice(slices, 61), slices[0])
  assert.equal(nearestSlice(slices, 66), slices[1])
  assert.equal(nearestSlice(slices, 90), slices[2])
})

test('lead plays the recorded attack just before the beat', () => {
  const lead = 0.03
  const at = Math.round((8 * phrase * rate) / stepsPerPhrase)
  const [left] = renderVoice(pitched([{ step: 8, len: 2, pitch: 60 }], {}, { start: 0.1, lead }), takes, rate, phrase)
  assert.equal(firstSound(left), at - Math.round(lead * rate) + 1)
  // A note on step 0 wraps its lead to the end of the loop.
  const [wrapped] = renderVoice(pitched([{ step: 0, len: 2, pitch: 60 }], {}, { start: 0.1, lead }), takes, rate, phrase)
  assert.ok(Math.abs(wrapped.at(-10)) > 0)
})

test('edited scores are saved per performer and cleaned on load', () => {
  const store = new Map()
  const storage = () => ({ getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) })
  saveScores(new Map([['sky', { notes: [{ step: 3, len: 2, pitch: 70 }] }], ['nobody', { notes: [] }]]), storage)
  const scores = loadScores(storage)
  assert.deepEqual([...scores.keys()], ['sky'])
  assert.deepEqual(scores.get('sky').notes, [{ step: 3, len: 2, pitch: 70 }])
})

test('each default custom voice sounds like its recorded loop', () => {
  for (const [id, voice] of Object.entries(customVoices)) {
    const takes = [0, 1].map((t) => {
      const { rate: r, data } = readWav('public/' + soundURL(id, t).replace(/^\.?\//, ''))
      return resample(data, r, 24000)
    })
    const [custom] = renderVoice(voice, takes, 24000, phrase)
    const { envelope } = likeness(custom, joinPhrases(takes[0][0], takes[1][0], 24000), 24000)
    assert.ok(envelope > 0.95, `${id}: loudness envelope correlation ${envelope.toFixed(3)}`)
  }
})

test('held notes last their full length, whatever slice they start from', () => {
  // A short pluck slice at 0.0 s and a steady slice to loop from 0.5 s.
  const voice = (pitch, len) => ({
    instrument: {
      kind: 'sample',
      gate: true,
      slices: [
        { take: 0, start: 0, length: 0.1, root: 60 },
        { take: 0, start: 0.5, length: 0.45, root: 72 },
      ],
      hold: { slice: 1, from: 0.05, to: 0.4, pluck: 0.05, decay: 10 },
    },
    score: { notes: [{ step: 0, len, pitch }] },
  })
  const stepSamples = (phrase * rate) / stepsPerPhrase
  for (const pitch of [55, 60, 66, 72, 80]) {
    const [left] = renderVoice(voice(pitch, 8), takes, rate, phrase)
    const level = (from, to) => Math.max(...left.subarray(from, to).map(Math.abs))
    // Still sounding just before the end of an 8-step note, silent after it.
    assert.ok(level(7 * stepSamples, 7.5 * stepSamples) > 0.5, 'pitch ' + pitch)
    assert.equal(level(8 * stepSamples + 2, 9 * stepSamples), 0)
  }
})
