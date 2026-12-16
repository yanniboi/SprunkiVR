// Render a performer's custom voice to a WAV for listening, without the game.
// Usage: node scripts/render-voice.mjs <id> [out.wav] [--with-wav]
// --with-wav appends the recorded loop after the custom one for comparison.
import fs from 'node:fs'
import { band, soundURL } from '../src/characters/catalog.mjs'
import { customVoices } from '../src/voices/custom.mjs'
import { renderVoice } from '../src/voices/render.mjs'
import { joinPhrases, phrase } from '../src/mix.mjs'

const [id, out = `${id}-custom.wav`] = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const voice = customVoices[id]
if (!voice) {
  console.error(`No custom voice for "${id}". Have: ${Object.keys(customVoices).join(', ')}`)
  process.exit(1)
}

function readWav(path) {
  const b = fs.readFileSync(path)
  const chunks = {}
  for (let p = 12; p + 8 <= b.length; ) {
    const n = b.readUInt32LE(p + 4)
    chunks[b.toString('ascii', p, p + 4)] = [p + 8, n]
    p += 8 + n + (n & 1)
  }
  const [f] = chunks['fmt ']
  const format = b.readUInt16LE(f),
    channels = b.readUInt16LE(f + 2),
    rate = b.readUInt32LE(f + 4),
    bits = b.readUInt16LE(f + 14)
  const [d, size] = chunks.data
  const frame = (channels * bits) / 8
  const frames = Math.floor(size / frame)
  const data = Array.from({ length: channels }, () => new Float32Array(frames))
  for (let i = 0; i < frames; i++)
    for (let c = 0; c < channels; c++) {
      const o = d + i * frame + (c * bits) / 8
      data[c][i] =
        bits === 16 ? b.readInt16LE(o) / 32768 : format === 3 ? b.readFloatLE(o) : b.readInt32LE(o) / 2 ** 31
    }
  return { rate, data }
}

function resample(channels, from, to) {
  if (from === to) return channels
  return channels.map((x) => {
    const y = new Float32Array(Math.floor((x.length * to) / from))
    for (let i = 0; i < y.length; i++) {
      const p = (i * from) / to,
        j = Math.floor(p)
      y[i] = x[j] + (p - j) * ((x[j + 1] ?? x[j]) - x[j])
    }
    return y
  })
}

const rate = 48000
const index = band.findIndex((member) => member.id === id)
const takes = [0, 1].map((t) => {
  const { rate: r, data } = readWav('public/' + soundURL(id, t).replace(/^\.?\//, ''))
  return resample(data, r, rate)
})
let channels = renderVoice(voice, takes, rate, phrase)
if (process.argv.includes('--with-wav'))
  channels = channels.map((custom, c) => {
    const original = joinPhrases(takes[0][c % takes[0].length], takes[1][c % takes[1].length], rate)
    const both = new Float32Array(custom.length * 4)
    both.set(custom)
    both.set(custom, custom.length)
    both.set(original, custom.length * 2)
    both.set(original, custom.length * 3)
    return both
  })

const frames = channels[0].length
const wav = Buffer.alloc(44 + frames * channels.length * 2)
wav.write('RIFF', 0)
wav.writeUInt32LE(36 + frames * channels.length * 2, 4)
wav.write('WAVEfmt ', 8)
wav.writeUInt32LE(16, 16)
wav.writeUInt16LE(1, 20)
wav.writeUInt16LE(channels.length, 22)
wav.writeUInt32LE(rate, 24)
wav.writeUInt32LE(rate * channels.length * 2, 28)
wav.writeUInt16LE(channels.length * 2, 32)
wav.writeUInt16LE(16, 34)
wav.write('data', 36)
wav.writeUInt32LE(frames * channels.length * 2, 40)
let peak = 0
for (let i = 0; i < frames; i++)
  channels.forEach((x, c) => {
    peak = Math.max(peak, Math.abs(x[i]))
    wav.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x[i])) * 32767), 44 + (i * channels.length + c) * 2)
  })
fs.writeFileSync(out, wav)
console.log(`${band[index].name}: wrote ${out} (${(frames / rate).toFixed(2)} s, peak ${peak.toFixed(2)})`)
