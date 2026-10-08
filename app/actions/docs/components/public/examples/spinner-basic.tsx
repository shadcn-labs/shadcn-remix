import { css } from 'remix/component'

import { Spinner } from '#app/ui/spinner.tsx'

export function SpinnerBasic() {
  return () => (
    <div
      mix={css({
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2rem',
      })}
    >
      <Spinner />
    </div>
  )
}
