import { createServer } from 'vite'
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
// Dev-only Voices panel: swap Sky between the recorded loop and its custom voice.
const server = await createServer({ server: { host: 'localhost', port: 5173, strictPort: true } })
await server.listen()
const browser = await chromium.launch({
  // Set CHROME to a local Chromium binary where Google Chrome isn't installed.
  ...(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' }),
  args: ['--autoplay-policy=no-user-gesture-required'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => { if (m.type() === 'error' || m.type()==='warning') console.warn('console:', m.text().slice(0, 200)) })
  await page.addInitScript(() => {
    const start = AudioBufferSourceNode.prototype.start
    window.starts = []
    AudioBufferSourceNode.prototype.start = function (...args) {
      const d = this.buffer.getChannelData(0)
      const first = d.findIndex((x) => Math.abs(x) > 0.02) / this.buffer.sampleRate
      window.starts.push({ when: args[0], at: this.context.currentTime, dur: this.buffer.duration, first })
      return start.apply(this, args)
    }
  })
  await page.goto('http://localhost:5173/')
  await page.waitForSelector('#vanilla:visible')
  await page.click('#vanilla')
  await page.waitForSelector('#mix:visible', { timeout: 20000 })
  assert.ok(await page.isVisible('#dev-voices'), 'Voices button visible on dev site')
  await page.locator('.name').nth(9).click() // Sky, recorded
  await page.waitForFunction(() => starts.some((s) => s.dur > 9), null, { timeout: 15000 })
  const wav = await page.evaluate(() => starts.at(-1))
  console.log('WAV start', wav)
  await page.click('#dev-voices')
  const rows = await page.locator('#voices-list li').count()
  assert.equal(rows, 19)
  const sky = page.locator('#voices-list li', { hasText: 'Sky' })
  const before = await page.evaluate(() => starts.length)
  await sky.getByRole('button', { name: 'Custom' }).click()
  assert.equal(await sky.getByRole('button', { name: 'Custom' }).getAttribute('aria-pressed'), 'true')
  assert.ok(await page.locator('#voices-list li', { hasText: 'Raddy' }).getByRole('button', { name: 'Custom' }).isDisabled())
  await page.waitForFunction((n) => starts.length > n, before, { timeout: 15000 })
  const custom = await page.evaluate(() => starts.at(-1))
  console.log('Custom start', custom)
  assert.ok(custom.first < 0.01, 'custom Sky plays from beat one')
  const phrase = 4.8
  assert.ok(custom.when > custom.at, 'swap is scheduled ahead')
  const offsetBeats = ((custom.when - wav.when) / phrase)
  assert.ok(Math.abs(offsetBeats - Math.round(offsetBeats)) < 1e-6, 'swap lands on a phrase boundary: ' + offsetBeats)
  // Persisted and back to WAV.
  assert.equal(await page.evaluate(() => localStorage.getItem('sprunkivr.voices.1')), '["sky"]')
  const swapped = await page.evaluate(() => starts.length)
  await sky.getByRole('button', { name: 'WAV' }).click()
  await page.waitForFunction((n) => starts.length > n, swapped, { timeout: 15000 })
  console.log('Back to WAV', await page.evaluate(() => starts.at(-1)))
  assert.equal(await page.evaluate(() => localStorage.getItem('sprunkivr.voices.1')), '[]')
  // Edit: adding a note switches Sky to Custom, saves the score and re-renders.
  await sky.getByRole('button', { name: 'Edit' }).click()
  await page.waitForSelector('#score-dialog[open]')
  assert.equal(await page.locator('#score-status').innerText(), 'WAV copy')
  const grid = page.locator('#score-grid')
  const box = await grid.boundingBox()
  const edits = await page.evaluate(() => starts.length)
  // Step 5, third row from the top: an empty cell in Sky's transcription.
  const scale = box.width / (await grid.evaluate((c) => c.width))
  const cellX = box.x + (54 + ((await grid.evaluate((c) => c.width)) - 54) / 64 * 5.5) * scale
  await page.mouse.click(cellX, box.y + 2.5 * 20 * scale)
  await page.waitForFunction(() => localStorage.getItem('sprunkivr.scores.1')?.includes('"step":5'))
  assert.match(await page.locator('#score-status').innerText(), /Edited/)
  assert.equal(await page.evaluate(() => localStorage.getItem('sprunkivr.voices.1')), '["sky"]')
  // The click auditions the note (a short buffer), then the edited loop is scheduled.
  await page.waitForFunction((n) => starts.slice(n).some((s) => s.dur < 2), edits)
  const heard = await page.evaluate((n) => starts.slice(n).find((s) => s.dur < 2).at, edits)
  await page.waitForFunction((t) => starts.some((s) => s.dur > 9 && s.at > t), heard, { timeout: 15000 })
  if (process.argv[2]) await page.screenshot({ path: process.argv[2] })
  await page.click('#score-reset')
  await page.waitForFunction(() => localStorage.getItem('sprunkivr.scores.1') === '{}')

  // Oren: one Kick lane; a click adds a hit on that lane.
  await page.keyboard.press('Escape')
  await page.click('#dev-voices')
  await page.locator('#voices-list li', { hasText: 'Oren' }).getByRole('button', { name: 'Edit' }).click()
  await page.waitForSelector('#score-dialog[open]')
  assert.match(await page.locator('#score-title').innerText(), /Oren/)
  assert.match(await page.locator('#score-help').innerText(), /hit/)
  const kicks = await grid.boundingBox()
  const kickScale = kicks.width / (await grid.evaluate((c) => c.width))
  const kickX = kicks.x + (54 + ((await grid.evaluate((c) => c.width)) - 54) / 64 * 3.5) * kickScale
  await page.mouse.click(kickX, kicks.y + 22 * kickScale)
  await page.waitForFunction(() => /"oren":\{"notes":\[[^\]]*"step":3,"len":\d+,"lane":0/.test(localStorage.getItem('sprunkivr.scores.1')))
  if (process.argv[3]) await page.screenshot({ path: process.argv[3] })
  await page.click('#score-reset')
  assert.deepEqual(errors, [])
  console.log('OK')
} finally {
  await browser.close()
  await server.close()
}
