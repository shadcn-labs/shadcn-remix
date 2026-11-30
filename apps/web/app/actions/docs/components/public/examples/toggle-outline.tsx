import { ItalicIcon } from '#app/ui/icons.tsx'
import { Toggle } from '#app/ui/toggle.tsx'

export function ToggleOutline() {
  return () => (
    <Toggle variant="outline" aria-label="Toggle italic">
      <ItalicIcon />
    </Toggle>
  )
}
