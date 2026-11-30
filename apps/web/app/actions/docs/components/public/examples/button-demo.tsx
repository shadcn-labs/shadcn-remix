import { css } from 'remix/component'

import { Button } from '#app/ui/button.tsx'
import { ArrowUpIcon } from '#app/ui/icons.tsx'

export function ButtonDemo() {
  return () => (
    <div
      mix={css({
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '0.5rem',
        '@media (min-width: 768px)': { flexDirection: 'row' },
      })}
    >
      <Button variant="outline">Button</Button>
      <Button variant="outline" size="icon" aria-label="Submit">
        <ArrowUpIcon />
      </Button>
    </div>
  )
}
