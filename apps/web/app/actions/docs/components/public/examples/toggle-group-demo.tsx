import { css } from 'remix/component'

import { BoldIcon, ItalicIcon, UnderlineIcon } from '#app/ui/icons.tsx'
import { ToggleGroup, ToggleGroupItem } from '#app/ui/toggle-group.tsx'

const icon = css({ height: '1rem', width: '1rem' })

export function ToggleGroupDemo() {
  return () => (
    <ToggleGroup variant="outline" type="multiple">
      <ToggleGroupItem value="bold" aria-label="Toggle bold">
        <BoldIcon mix={icon} />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic">
        <ItalicIcon mix={icon} />
      </ToggleGroupItem>
      <ToggleGroupItem value="strikethrough" aria-label="Toggle strikethrough">
        <UnderlineIcon mix={icon} />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
