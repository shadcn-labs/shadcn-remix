import type { Handle } from 'remix/ui'
import { css } from 'remix/ui'

export interface SpinnerProps {
  size?: 'default' | 'sm' | 'lg'
}

const sizeStyles = {
  default: css({ width: '20px', height: '20px' }),
  sm: css({ width: '16px', height: '16px' }),
  lg: css({ width: '24px', height: '24px' }),
}

const spinnerStyles = css({
  display: 'inline-block',
  borderRadius: '50%',
  border: '2px solid var(--muted)',
  borderTopColor: 'var(--primary)',
  animation: 'spin 0.6s linear infinite',
})

export function Spinner(handle: Handle<SpinnerProps>) {
  return () => {
    let { size = 'default' } = handle.props
    return <div role="status" aria-label="Loading" mix={[spinnerStyles, sizeStyles[size]]} />
  }
}

export { spinnerStyles }
