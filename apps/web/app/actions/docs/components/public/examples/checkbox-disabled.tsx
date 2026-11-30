import { css } from 'remix/component'

import { Checkbox } from '#app/ui/checkbox.tsx'

const rowStyles = css({
  display: 'flex',
  alignItems: 'center',
  '& > :not(:last-child)': { marginInlineEnd: '0.5rem' },
})
const labelStyles = css({
  fontSize: '0.875rem',
  lineHeight: 1,
  fontWeight: 500,
  '.peer:disabled ~ &': { cursor: 'not-allowed', opacity: 0.7 },
})

export function CheckboxDisabled() {
  return () => (
    <div mix={rowStyles}>
      <Checkbox id="terms2" disabled />
      <label htmlFor="terms2" mix={labelStyles}>
        Accept terms and conditions
      </label>
    </div>
  )
}
