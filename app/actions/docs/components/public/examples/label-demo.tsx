import { css } from 'remix/component'

import { Checkbox } from '#app/ui/checkbox.tsx'
import { Label } from '#app/ui/label.tsx'

export function LabelDemo() {
  return () => (
    <div>
      <div
        mix={css({
          display: 'flex',
          alignItems: 'center',
          '& > :not(:last-child)': { marginInlineEnd: '0.5rem' },
        })}
      >
        <Checkbox id="terms" />
        <Label htmlFor="terms">Accept terms and conditions</Label>
      </div>
    </div>
  )
}
