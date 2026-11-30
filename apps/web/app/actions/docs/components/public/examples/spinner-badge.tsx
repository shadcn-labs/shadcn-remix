import { css } from 'remix/component'

import { Badge } from '#app/ui/badge.tsx'
import { Spinner } from '#app/ui/spinner.tsx'

export function SpinnerBadge() {
  return () => (
    <div mix={css({ display: 'flex', alignItems: 'center', gap: '1rem', '--radius': '1.2rem' })}>
      <Badge>
        <Spinner />
        Syncing
      </Badge>
      <Badge variant="secondary">
        <Spinner />
        Updating
      </Badge>
      <Badge variant="outline">
        <Spinner />
        Processing
      </Badge>
    </div>
  )
}
