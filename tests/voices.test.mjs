import { test } from 'node:test'
import assert from 'node:assert/strict'
import { renderVoice } from '../src/voices/render.mjs'
import { normaliseScore, steps, stepsPerPhrase } from '../src/voices/score.mjs'
import { customVoices, loadCustomised, saveCustomised } from '../src/voices/custom.mjs'
import { band, cast } from '../src/characters/catalog.mjs'
import { phrase } from '../src/mix.mjs'

const rate = 8000
// A one-second take: a 100 Hz sine, so pitch can be measured by zero crossings.
const sine = Float32Array.from({ length: rate }, (_, i) => Math.sin((2 * Math.PI * 100 * i) / rate))
const takes = [[sine]]
const pitched = (notes, extra = {}) => ({
  instrument: { kind: 'sample', take: 0, start: 0, length: 0.5, root: 60, ...extra },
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
