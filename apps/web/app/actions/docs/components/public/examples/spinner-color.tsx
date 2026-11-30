import { css } from 'remix/component'

import { Spinner } from '#app/ui/spinner.tsx'

const size6 = css({ width: '1.5rem', height: '1.5rem' })

export function SpinnerColor() {
  return () => (
    <div mix={css({ display: 'flex', alignItems: 'center', gap: '1.5rem' })}>
      <Spinner mix={[size6, css({ color: 'oklch(63.7% 0.237 25.331)' })]} />
      <Spinner mix={[size6, css({ color: 'oklch(72.3% 0.219 149.579)' })]} />
      <Spinner mix={[size6, css({ color: 'oklch(62.3% 0.214 259.815)' })]} />
      <Spinner mix={[size6, css({ color: 'oklch(79.5% 0.184 86.047)' })]} />
      <Spinner mix={[size6, css({ color: 'oklch(62.7% 0.265 303.9)' })]} />
    </div>
  )
}
