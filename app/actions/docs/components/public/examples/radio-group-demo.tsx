import { css } from 'remix/component'

import { Label } from '#app/ui/label.tsx'
import { RadioGroup, RadioGroupItem } from '#app/ui/radio-group.tsx'

const rowStyles = css({ display: 'flex', alignItems: 'center', gap: '0.75rem' })

export function RadioGroupDemo() {
  return () => (
    <RadioGroup defaultValue="comfortable">
      <div mix={rowStyles}>
        <RadioGroupItem value="default" id="r1" />
        <Label htmlFor="r1">Default</Label>
      </div>
      <div mix={rowStyles}>
        <RadioGroupItem value="comfortable" id="r2" />
        <Label htmlFor="r2">Comfortable</Label>
      </div>
      <div mix={rowStyles}>
        <RadioGroupItem value="compact" id="r3" />
        <Label htmlFor="r3">Compact</Label>
      </div>
    </RadioGroup>
  )
}
