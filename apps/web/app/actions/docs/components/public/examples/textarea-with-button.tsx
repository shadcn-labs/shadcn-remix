import { css } from 'remix/component'

import { Button } from '#app/ui/button.tsx'
import { Textarea } from '#app/ui/textarea.tsx'

const gridStyles = css({ display: 'grid', width: '100%', gap: '0.5rem' })

export function TextareaWithButton() {
  return () => (
    <div mix={gridStyles}>
      <Textarea placeholder="Type your message here." />
      <Button>Send message</Button>
    </div>
  )
}
