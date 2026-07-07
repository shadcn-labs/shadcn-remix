import type { Handle } from 'remix/ui'
import { css } from 'remix/ui'

export interface SeparatorProps {
  orientation?: 'horizontal' | 'vertical'
  decorative?: boolean
}

const horizontalStyles = css({
  height: '1px',
  width: '100%',
  backgroundColor: 'var(--border)',
  flexShrink: 0,
})

const verticalStyles = css({
  width: '1px',
  height: '100%',
  backgroundColor: 'var(--border)',
  alignSelf: 'stretch',
  flexShrink: 0,
})

export function Separator(handle: Handle<SeparatorProps>) {
  return () => {
    let { orientation = 'horizontal', decorative = true } = handle.props

    return (
      <div
        role={decorative ? 'none' : 'separator'}
        aria-orientation={orientation}
        mix={orientation === 'horizontal' ? horizontalStyles : verticalStyles}
      />
    )
  }
}

export { horizontalStyles as separatorHorizontalStyles, verticalStyles as separatorVerticalStyles }
