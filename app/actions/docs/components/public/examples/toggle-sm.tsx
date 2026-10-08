import { ItalicIcon } from '#app/ui/icons.tsx'
import { Toggle } from '#app/ui/toggle.tsx'

export function ToggleSm() {
  return () => (
    <Toggle size="sm" aria-label="Toggle italic">
      <ItalicIcon />
    </Toggle>
  )
}
