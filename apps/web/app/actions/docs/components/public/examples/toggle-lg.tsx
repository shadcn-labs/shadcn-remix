import { ItalicIcon } from '#app/ui/icons.tsx'
import { Toggle } from '#app/ui/toggle.tsx'

export function ToggleLg() {
  return () => (
    <Toggle size="lg" aria-label="Toggle italic">
      <ItalicIcon />
    </Toggle>
  )
}
