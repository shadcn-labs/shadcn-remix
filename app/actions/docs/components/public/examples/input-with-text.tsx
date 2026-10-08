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
const mutedStyles = css({
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--muted-foreground)',
})

export function InputWithText() {
  return () => (
    <div mix={gridStyles}>
      <Label htmlFor="email-2">Email</Label>
      <Input type="email" id="email-2" placeholder="Email" />
      <p mix={mutedStyles}>Enter your email address.</p>
    </div>
  )
}
