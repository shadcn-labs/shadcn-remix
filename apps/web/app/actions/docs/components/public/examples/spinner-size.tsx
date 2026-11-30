import { css } from 'remix/component'

import { Spinner } from '#app/ui/spinner.tsx'

export function SpinnerSize() {
  return () => (
    <div mix={css({ display: 'flex', alignItems: 'center', gap: '1.5rem' })}>
      <Spinner mix={css({ width: '0.75rem', height: '0.75rem' })} />
      <Spinner mix={css({ width: '1rem', height: '1rem' })} />
      <Spinner mix={css({ width: '1.5rem', height: '1.5rem' })} />
      <Spinner mix={css({ width: '2rem', height: '2rem' })} />
    </div>
  )
}
