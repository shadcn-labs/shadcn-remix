import type { Handle } from 'remix/ui'
import { css } from 'remix/ui'

export interface ProgressProps {
  value?: number
  max?: number
}

const trackStyles = css({
  position: 'relative',
  width: '100%',
  height: '8px',
  overflow: 'hidden',
  borderRadius: '9999px',
  backgroundColor: 'var(--secondary)',
})

const indicatorStyles = css({
  height: '100%',
  width: '100%',
  borderRadius: '9999px',
  backgroundColor: 'var(--primary)',
  transition: 'transform 150ms ease',
})

export function Progress(handle: Handle<ProgressProps>) {
  return () => {
    let { value = 0, max = 100 } = handle.props
    let percentage = Math.min(Math.max((value / max) * 100, 0), 100)

    return (
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        mix={trackStyles}
      >
        <div
          mix={indicatorStyles}
          style={{ transform: `translateX(-${100 - percentage}%)` }}
        />
      </div>
    )
  }
}

export { trackStyles as progressTrackStyles, indicatorStyles as progressIndicatorStyles }
