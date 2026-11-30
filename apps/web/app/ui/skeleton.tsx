import { css, type Handle, type Props } from 'remix/component'

const skeletonStyles = css({
  animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  borderRadius: 'calc(var(--radius) - 2px)',
  backgroundColor: 'var(--accent)',
})

export function Skeleton(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="skeleton" {...props} mix={[skeletonStyles, mix]} />
  }
}
