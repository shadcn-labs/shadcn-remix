import { css, on, type Handle, type Props } from 'remix/component'

const labelStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  lineHeight: 1,
  fontWeight: 500,
  userSelect: 'none',
  '&:is(:where(.group)[data-disabled="true"] *)': { pointerEvents: 'none', opacity: 0.5 },
  '&:is(:where(.peer):disabled ~ *)': { cursor: 'not-allowed', opacity: 0.5 },
})

/**
 * Radix Label behavior: double-clicking the label text must not select it, unless the click
 * lands on a control rendered inside the label.
 */
const preventDoubleClickSelection = on<HTMLLabelElement, 'mousedown'>('mousedown', (event) => {
  let target = event.target as Element
  if (target.closest('button, input, select, textarea')) return
  if (!event.defaultPrevented && event.detail > 1) event.preventDefault()
})

export function Label(handle: Handle<Props<'label'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return (
      <label
        data-slot="label"
        {...props}
        mix={[labelStyles, preventDoubleClickSelection, mix]}
      />
    )
  }
}
