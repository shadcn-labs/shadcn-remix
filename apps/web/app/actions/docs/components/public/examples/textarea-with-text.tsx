import { css } from 'remix/component'

import { Label } from '#app/ui/label.tsx'
import { Textarea } from '#app/ui/textarea.tsx'

const gridStyles = css({ display: 'grid', width: '100%', gap: '0.75rem' })
const mutedStyles = css({
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--muted-foreground)',
})

export function TextareaWithText() {
  return () => (
    <div mix={gridStyles}>
      <Label htmlFor="message-2">Your Message</Label>
      <Textarea placeholder="Type your message here." id="message-2" />
      <p mix={mutedStyles}>Your message will be copied to the support team.</p>
    </div>
  )
}
