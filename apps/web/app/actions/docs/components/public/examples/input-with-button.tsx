import { css } from 'remix/component'

import { Button } from '#app/ui/button.tsx'
import { Input } from '#app/ui/input.tsx'

const rowStyles = css({
  display: 'flex',
  width: '100%',
  maxWidth: '24rem',
  alignItems: 'center',
  gap: '0.5rem',
})

export function InputWithButton() {
  return () => (
    <div mix={rowStyles}>
      <Input type="email" placeholder="Email" />
      <Button type="submit" variant="outline">
        Subscribe
      </Button>
    </div>
  )
}
