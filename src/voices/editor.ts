import type { Band } from '../music'
import { customVoices } from './custom.mjs'
import { noteName, normaliseScore, steps, stepsPerPhrase, type Note, type Score } from './score.mjs'

// Dev tool: a step grid for one performer's score. Rows are pitches (or drum
// lanes), columns are half beats across both phrases. Edits play from the next phrase.
export function scoreEditor(band: Band, onChange: (id: string, score?: Score) => void) {
  const dialog = document.getElementById('score-dialog') as HTMLDialogElement
  const title = document.getElementById('score-title')!
  const status = document.getElementById('score-status')!
  const canvas = document.getElementById('score-grid') as HTMLCanvasElement
  const ctx = canvas.getContext('2d')!
  const labelWidth = 54
  let rowHeight = 20
  let id = ''
  let notes: Note[] = []
  let history: Note[][] = []
  let rows: { pitch?: number; lane?: number; label: string; sharp?: boolean }[] = []
  let ringing = false
  let drag: Note | undefined
  let timer = 0
  let frame = 0

  const instrument = () => customVoices[id].instrument
  const cellWidth = () => (canvas.width - labelWidth) / steps
  const same = (a: Note, b: { pitch?: number; lane?: number }) =>
    instrument().kind === 'drums' ? a.lane === b.lane : a.pitch === b.pitch

  function layout() {
    const inst = instrument()
    if (inst.kind === 'drums') {
      rows = inst.lanes.map((lane, i) => ({ lane: i, label: lane.name ?? 'Lane ' + (i + 1) })).reverse()
    } else {
      const pitches = [...inst.slices.map((s) => s.root ?? 60), ...notes.map((n) => n.pitch ?? 60)]
      let lo = Math.min(...pitches) - 3,
        hi = Math.max(...pitches) + 3
      while (hi - lo < 23) (hi - lo) % 2 ? lo-- : hi++
      rows = []
      for (let p = hi; p >= lo; p--) rows.push({ pitch: p, label: noteName(p), sharp: noteName(p).includes('#') })
    }
    // Hits and ringing notes have no length to edit; draw them as one cell.
    ringing = inst.kind === 'drums' || !inst.gate
    rowHeight = inst.kind === 'drums' ? 44 : 20
    canvas.width = Math.max(900, Math.round(canvas.clientWidth * devicePixelRatio) || 900)
    canvas.height = rows.length * rowHeight + 18
  }

  function draw() {
    const w = cellWidth()
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.font = '600 12px Fredoka,sans-serif'
    ctx.textBaseline = 'middle'
    rows.forEach((row, r) => {
      const y = r * rowHeight
      ctx.fillStyle = row.sharp ? '#ece6fb' : r % 2 ? '#fffdf3' : '#fff9de'
      ctx.fillRect(labelWidth, y, canvas.width - labelWidth, rowHeight)
      ctx.fillStyle = '#24314e'
      ctx.fillText(row.label, 6, y + rowHeight / 2)
    })
    for (let s = 0; s <= steps; s++) {
      ctx.fillStyle = s % stepsPerPhrase === 0 ? '#24314e' : s % 8 === 0 ? '#7a83a6' : s % 2 === 0 ? '#c9cbe0' : '#e6e6ef'
      ctx.fillRect(labelWidth + s * w - (s % stepsPerPhrase ? 0.5 : 1), 0, s % stepsPerPhrase ? 1 : 2, rows.length * rowHeight)
    }
    // Beat numbers along the bottom, per phrase.
    ctx.fillStyle = '#5943aa'
    for (let s = 0; s < steps; s += 8) ctx.fillText(String((s % stepsPerPhrase) / 2 + 1), labelWidth + s * w + 3, rows.length * rowHeight + 9)
    for (const note of notes) {
      const r = rows.findIndex((row) => same(note, row))
      if (r < 0) continue
      const x = labelWidth + note.step * w
      const width = (ringing ? 1 : Math.min(note.len, steps - note.step)) * w
      ctx.globalAlpha = 0.35 + 0.65 * (note.vel ?? 1)
      ctx.fillStyle = '#7055db'
      ctx.beginPath()
      ctx.roundRect(x + 1, r * rowHeight + 2, Math.max(4, width - 2), rowHeight - 4, 5)
      ctx.fill()
      ctx.globalAlpha = 1
    }
    if (band.running) {
      const loop = 2 * band.duration
      const x = labelWidth + ((band.seconds % loop) / loop) * steps * w
      ctx.fillStyle = '#ff6f00'
      ctx.fillRect(x - 1, 0, 2, rows.length * rowHeight)
    }
  }

  function tick() {
    draw()
    frame = dialog.open ? requestAnimationFrame(tick) : 0
  }

  function cell(event: PointerEvent) {
    const box = canvas.getBoundingClientRect()
    const x = ((event.clientX - box.left) / box.width) * canvas.width
    const y = ((event.clientY - box.top) / box.height) * canvas.height
    const step = Math.floor((x - labelWidth) / cellWidth())
    const row = rows[Math.floor(y / rowHeight)]
    return step >= 0 && step < steps && row ? { step, row } : undefined
  }

  function commit() {
    const score = normaliseScore({ notes })
    notes = score.notes
    clearTimeout(timer)
    timer = window.setTimeout(() => onChange(id, score), 150)
    status.textContent = 'Edited · plays from the next phrase'
  }

  canvas.onpointerdown = (event) => {
    const hit = cell(event)
    if (!hit) return
    history.push(notes.map((n) => ({ ...n })))
    const covering = notes.find(
      (n) => same(n, hit.row) && (ringing ? n.step === hit.step : n.step <= hit.step && hit.step < n.step + n.len),
    )
    if (covering) {
      notes = notes.filter((n) => n !== covering)
      commit()
      return
    }
    drag = { step: hit.step, len: 2, ...(hit.row.lane === undefined ? { pitch: hit.row.pitch } : { lane: hit.row.lane }) }
    notes.push(drag)
    void band.audition(id, hit.row)
    canvas.setPointerCapture(event.pointerId)
  }
  canvas.onpointermove = (event) => {
    const hit = drag && !ringing && cell(event)
    if (drag && hit && hit.step !== drag.step) drag.len = Math.max(1, hit.step - drag.step + 1)
  }
  canvas.onpointerup = () => {
    if (!drag) return
    drag = undefined
    commit()
  }

  const button = (name: string) => document.getElementById(name) as HTMLButtonElement
  button('score-undo').onclick = () => {
    const previous = history.pop()
    if (!previous) return
    notes = previous
    commit()
  }
  button('score-clear').onclick = () => {
    history.push(notes)
    notes = []
    commit()
  }
  button('score-reset').onclick = () => {
    history.push(notes)
    notes = normaliseScore(customVoices[id].score).notes
    clearTimeout(timer)
    onChange(id, undefined)
    status.textContent = 'WAV copy · plays from the next phrase'
  }
  button('score-copy').onclick = async () => {
    const text = JSON.stringify({ notes }, null, 0).replaceAll('},{', '},\n{')
    try {
      await navigator.clipboard.writeText(text)
      status.textContent = 'Score copied as JSON'
    } catch {
      console.log(text)
      status.textContent = 'Clipboard blocked: score logged to the console'
    }
  }
  dialog.addEventListener('close', () => {
    cancelAnimationFrame(frame)
    frame = 0
  })

  return function open(performer: string, name: string, part: string, edited: boolean) {
    id = performer
    notes = normaliseScore(band.voiceOf(id)!.score).notes
    history = []
    title.textContent = `${name} · ${part}`
    status.textContent = edited ? 'Edited' : 'WAV copy'
    dialog.showModal()
    layout()
    document.getElementById('score-help')!.textContent = instrument().kind === 'drums'
      ? 'Click a cell to add a hit, click a hit to remove it. Drums play rhythm only.'
      : ringing
      ? 'Click a cell to add a note, click a note to remove it. Notes ring out like the recording, so length is fixed.'
      : 'Click or drag to add a note; its length is how long it sounds. Click a note to remove it.'
    if (!frame) tick()
  }
}
