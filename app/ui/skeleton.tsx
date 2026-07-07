import type { Handle } from 'remix/ui'
import { css } from 'remix/ui'

export interface SkeletonProps {
  className?: string
}

const skeletonStyles = css({
  borderRadius: 'var(--radius)',
  backgroundColor: 'var(--muted)',
  animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
})

export function Skeleton(handle: Handle<SkeletonProps>) {
  return () => {
    return <div mix={skeletonStyles} />
  }
}

export { skeletonStyles }
