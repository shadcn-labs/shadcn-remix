import type { Handle } from 'remix/ui'
import { css } from 'remix/ui'

export interface SkeletonProps {
  width?: string
  height?: string
}

const skeletonStyles = css({
  borderRadius: 'var(--radius)',
  backgroundColor: 'var(--muted)',
  animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
})

export function Skeleton(handle: Handle<SkeletonProps>) {
  return () => (
    <div
      aria-hidden="true"
      mix={skeletonStyles}
      style={{ width: handle.props.width ?? '100%', height: handle.props.height ?? '20px' }}
    />
  )
}

export { skeletonStyles }
