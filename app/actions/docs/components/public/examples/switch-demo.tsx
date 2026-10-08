import { css } from 'remix/component'

import { Label } from '#app/ui/label.tsx'
import { Switch } from '#app/ui/switch.tsx'

const rowStyles = css({
  display: 'flex',
  alignItems: 'center',
  '& > :not(:last-child)': { marginInlineEnd: '0.5rem' },
})

export function SwitchDemo() {
  return () => (
    <div mix={rowStyles}>
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode">Airplane Mode</Label>
    </div>
  )
}
