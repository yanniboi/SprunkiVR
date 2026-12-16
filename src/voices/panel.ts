import type { Band } from '../music'
import { cast } from '../characters/catalog.mjs'
import { customVoices, loadCustomised, saveCustomised } from './custom.mjs'

// Dev tool: pick a recorded WAV loop or a custom voice for each Phase 1 performer.
export function voicePanel(band: Band) {
  const chosen = loadCustomised()
  for (const id of chosen) band.setCustom(id, true)
  const dialog = document.getElementById('voices-dialog') as HTMLDialogElement
  const list = document.getElementById('voices-list')!

  function render() {
    list.replaceChildren(
      ...cast.map(({ id, name, part }) => {
        const row = document.createElement('li')
        const label = document.createElement('span')
        label.append(name + ' ')
        const detail = document.createElement('small')
        detail.textContent = customVoices[id] ? part : part + ' · no custom voice yet'
        label.append(detail)
        const choice = (text: string, custom: boolean) => {
          const button = document.createElement('button')
          button.type = 'button'
          button.textContent = text
          button.setAttribute('aria-pressed', String(band.isCustom(id) === custom))
          button.disabled = custom && !customVoices[id]
          button.onclick = () => {
            band.unlock()
            band.setCustom(id, custom)
            if (custom) chosen.add(id)
            else chosen.delete(id)
            saveCustomised(chosen)
            render()
          }
          return button
        }
        row.append(label, choice('WAV', false), choice('Custom', true))
        return row
      }),
    )
  }

  document.getElementById('dev-voices')!.onclick = () => {
    render()
    dialog.showModal()
  }
}
