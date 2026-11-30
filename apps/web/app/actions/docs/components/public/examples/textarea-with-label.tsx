import { css } from 'remix/component'

import { Label } from '#app/ui/label.tsx'
import { Textarea } from '#app/ui/textarea.tsx'

const gridStyles = css({ display: 'grid', width: '100%', gap: '0.75rem' })

export function TextareaWithLabel() {
  return () => (
    <div mix={gridStyles}>
      <Label htmlFor="message">Your message</Label>
      <Textarea placeholder="Type your message here." id="message" />
    </div>
  )
}
