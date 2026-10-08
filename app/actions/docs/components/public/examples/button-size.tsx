import { css } from 'remix/component'

import { Button } from '#app/ui/button.tsx'
import { ArrowUpRightIcon } from '#app/ui/icons.tsx'

const row = css({ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' })

export function ButtonSize() {
  return () => (
    <div
      mix={css({
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '2rem',
        '@media (min-width: 640px)': { flexDirection: 'row' },
      })}
    >
      <div mix={row}>
        <Button size="sm" variant="outline">
          Small
        </Button>
        <Button size="icon-sm" aria-label="Submit" variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
      <div mix={row}>
        <Button variant="outline">Default</Button>
        <Button size="icon" aria-label="Submit" variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
      <div mix={row}>
        <Button variant="outline" size="lg">
          Large
        </Button>
        <Button size="icon-lg" aria-label="Submit" variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
    </div>
  )
}
