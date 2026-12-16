import type { Band } from '../music'
import { cast } from '../characters/catalog.mjs'
import { customVoices, loadCustomised, saveCustomised, loadScores, saveScores } from './custom.mjs'
import { scoreEditor } from './editor'

// Dev tool: pick a recorded WAV loop or a custom voice for each Phase 1
// performer, and edit custom scores. Saved in this browser only.
export function voicePanel(band: Band) {
  const chosen = loadCustomised()
  const scores = loadScores()
  for (const [id, score] of scores) band.setScore(id, score)
  for (const id of chosen) band.setCustom(id, true)
  const dialog = document.getElementById('voices-dialog') as HTMLDialogElement
  const list = document.getElementById('voices-list')!

  function choose(id: string, custom: boolean) {
    band.unlock()
    band.setCustom(id, custom)
    if (custom) chosen.add(id)
    else chosen.delete(id)
    saveCustomised(chosen)
  }

  const edit = scoreEditor(band, (id, score) => {
    if (score) scores.set(id, score)
    else scores.delete(id)
    saveScores(scores)
    band.setScore(id, score)
  })

  function render() {
    list.replaceChildren(
      ...cast.map(({ id, name, part }) => {
        const has = !!customVoices[id]
        const row = document.createElement('li')
        const label = document.createElement('span')
        label.append(name + ' ')
        const detail = document.createElement('small')
        detail.textContent = !has ? part + ' · no custom voice yet' : scores.has(id) ? part + ' · edited' : part
        label.append(detail)
        const button = (text: string, action: () => void, pressed?: boolean) => {
          const element = document.createElement('button')
          element.type = 'button'
          element.textContent = text
          if (pressed !== undefined) element.setAttribute('aria-pressed', String(pressed))
          element.onclick = action
          return element
        }
        const custom = button('Custom', () => (choose(id, true), render()), band.isCustom(id))
        custom.disabled = !has
        const editor = button('Edit', () => {
          // Editing is only audible on the custom voice.
          choose(id, true)
          dialog.close()
          edit(id, name, part, scores.has(id))
        })
        editor.classList.add('edit')
        editor.disabled = !has
        row.append(label, button('WAV', () => (choose(id, false), render()), !band.isCustom(id)), custom, editor)
        return row
      }),
    )
  }

  document.getElementById('dev-voices')!.onclick = () => {
    render()
    dialog.showModal()
  }
}
