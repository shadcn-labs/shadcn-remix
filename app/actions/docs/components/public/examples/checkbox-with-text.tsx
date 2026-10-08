import { css } from 'remix/component'

import { Checkbox } from '#app/ui/checkbox.tsx'

const rowStyles = css({ display: 'flex', gap: '0.5rem' })
const textStyles = css({ display: 'grid', gap: '0.375rem', lineHeight: 1 })
const labelStyles = css({
  fontSize: '0.875rem',
  lineHeight: 1,
  fontWeight: 500,
  '.peer:disabled ~ &': { cursor: 'not-allowed', opacity: 0.7 },
})
const mutedStyles = css({
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--muted-foreground)',
})

export function CheckboxWithText() {
  return () => (
    <div mix={rowStyles}>
      <Checkbox id="terms1" />
      <div mix={textStyles}>
        <label htmlFor="terms1" mix={labelStyles}>
          Accept terms and conditions
        </label>
        <p mix={mutedStyles}>You agree to our Terms of Service and Privacy Policy.</p>
      </div>
    </div>
  )
}
