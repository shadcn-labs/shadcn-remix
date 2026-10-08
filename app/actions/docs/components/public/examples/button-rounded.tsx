import { css } from 'remix/component'

import { Button } from '#app/ui/button.tsx'
import { ArrowUpIcon } from '#app/ui/icons.tsx'

export function ButtonRounded() {
  return () => (
    <div mix={css({ display: 'flex', flexDirection: 'column', gap: '2rem' })}>
      <Button
        variant="outline"
        size="icon"
        aria-label="Scroll to top"
        mix={css({ borderRadius: '9999px' })}
      >
        <ArrowUpIcon />
      </Button>
    </div>
  )
}
