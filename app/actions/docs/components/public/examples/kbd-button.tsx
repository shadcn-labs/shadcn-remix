import { css } from 'remix/component'

import { Button } from '#app/ui/button.tsx'
import { Kbd } from '#app/ui/kbd.tsx'

const tightEnd = css({ paddingRight: '0.5rem' })

export function KbdButton() {
  return () => (
    <div mix={css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' })}>
      <Button variant="outline" size="sm" mix={tightEnd}>
        Accept <Kbd>⏎</Kbd>
      </Button>
      <Button variant="outline" size="sm" mix={tightEnd}>
        Cancel <Kbd>Esc</Kbd>
      </Button>
    </div>
  )
}
