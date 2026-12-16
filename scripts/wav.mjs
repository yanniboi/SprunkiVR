// WAV helpers for scripts and tests that compare custom voices with the recordings.
import fs from 'node:fs'

export function readWav(path) {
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

export function resample(channels, from, to) {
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

/** Correlation of loudness per half beat: 1 when notes and dynamics line up. */
export function likeness(a, b, rate, seconds = 0.15) {
  const size = Math.round(rate * seconds)
  const frames = Math.floor(Math.min(a.length, b.length) / size)
  const level = (x) =>
    Array.from({ length: frames }, (_, k) => {
      let sum = 0
      for (let j = k * size; j < (k + 1) * size; j++) sum += x[j] ** 2
      return Math.sqrt(sum / size)
    })
  const [p, q] = [level(a), level(b)]
  const mean = (x) => x.reduce((s, v) => s + v, 0) / x.length
  const [mp, mq] = [mean(p), mean(q)]
  let n = 0, dp = 0, dq = 0
  for (let i = 0; i < frames; i++) {
    n += (p[i] - mp) * (q[i] - mq)
    dp += (p[i] - mp) ** 2
    dq += (q[i] - mq) ** 2
  }
  return { envelope: n / Math.sqrt(dp * dq) }
}
