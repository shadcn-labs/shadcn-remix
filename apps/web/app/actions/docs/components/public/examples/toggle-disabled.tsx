import { css } from 'remix/component'

import { UnderlineIcon } from '#app/ui/icons.tsx'
import { Toggle } from '#app/ui/toggle.tsx'

export function ToggleDisabled() {
  return () => (
    <Toggle aria-label="Toggle italic" disabled>
      <UnderlineIcon mix={css({ height: '1rem', width: '1rem' })} />
    </Toggle>
  )
}
