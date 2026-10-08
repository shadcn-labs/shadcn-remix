import { css } from 'remix/component'

import { Input } from '#app/ui/input.tsx'
import { Label } from '#app/ui/label.tsx'

const gridStyles = css({
  display: 'grid',
  width: '100%',
  maxWidth: '24rem',
  alignItems: 'center',
  gap: '0.75rem',
})

export function InputWithLabel() {
  return () => (
    <div mix={gridStyles}>
      <Label htmlFor="email">Email</Label>
      <Input type="email" id="email" placeholder="Email" />
    </div>
  )
}
