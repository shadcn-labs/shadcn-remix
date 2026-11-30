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

export function InputFile() {
  return () => (
    <div mix={gridStyles}>
      <Label htmlFor="picture">Picture</Label>
      <Input id="picture" type="file" />
    </div>
  )
}
