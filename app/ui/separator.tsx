import { css, type Handle, type Props } from 'remix/component'

export interface SeparatorProps extends Props<'div'> {
  orientation?: 'horizontal' | 'vertical'
  /**
   * When `true` (default) the separator is purely visual (`role="none"`); when `false` it is
   * exposed to assistive technology as `role="separator"`.
   */
  decorative?: boolean
}

const separatorStyles = css({
  flexShrink: 0,
  backgroundColor: 'var(--border)',
  '&[data-orientation="horizontal"]': { height: '1px', width: '100%' },
  '&[data-orientation="vertical"]': { height: '100%', width: '1px' },
})

export function Separator(handle: Handle<SeparatorProps>) {
  return () => {
    let { orientation = 'horizontal', decorative = true, mix, ...props } = handle.props

    return (
      <div
        data-slot="separator"
        data-orientation={orientation}
        role={decorative ? 'none' : 'separator'}
        aria-orientation={!decorative && orientation === 'vertical' ? 'vertical' : undefined}
        {...props}
        mix={[separatorStyles, mix]}
      />
    )
  }
}
