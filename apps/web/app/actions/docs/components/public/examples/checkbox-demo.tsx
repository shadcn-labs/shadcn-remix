import { css } from 'remix/component'

import { Checkbox } from '#app/ui/checkbox.tsx'
import { Label } from '#app/ui/label.tsx'

const stackStyles = css({ display: 'flex', flexDirection: 'column', gap: '1.5rem' })
const rowCenterStyles = css({ display: 'flex', alignItems: 'center', gap: '0.75rem' })
const rowStartStyles = css({ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' })
const textStackStyles = css({ display: 'grid', gap: '0.5rem' })
const mutedStyles = css({
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--muted-foreground)',
})
const cardStyles = css({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '0.75rem',
  borderRadius: 'var(--radius)',
  borderWidth: '1px',
  padding: '0.75rem',
  '&:hover': { backgroundColor: 'color-mix(in oklab, var(--accent) 50%, transparent)' },
  '&:has([aria-checked="true"])': {
    borderColor: 'oklch(54.6% 0.245 262.881)',
    backgroundColor: 'oklch(97% 0.014 254.604)',
  },
  '.dark &:has([aria-checked="true"])': {
    borderColor: 'oklch(37.9% 0.146 265.522)',
    backgroundColor: 'oklch(28.2% 0.091 267.935)',
  },
})
const blueCheckboxStyles = css({
  '&[data-state="checked"]': {
    borderColor: 'oklch(54.6% 0.245 262.881)',
    backgroundColor: 'oklch(54.6% 0.245 262.881)',
    color: 'white',
  },
  '.dark &[data-state="checked"]': {
    borderColor: 'oklch(48.8% 0.243 264.376)',
    backgroundColor: 'oklch(48.8% 0.243 264.376)',
  },
})
const cardTextStyles = css({ display: 'grid', gap: '0.375rem', fontWeight: 400 })
const cardTitleStyles = css({ fontSize: '0.875rem', lineHeight: 1, fontWeight: 500 })

export function CheckboxDemo() {
  return () => (
    <div mix={stackStyles}>
      <div mix={rowCenterStyles}>
        <Checkbox id="terms" />
        <Label htmlFor="terms">Accept terms and conditions</Label>
      </div>
      <div mix={rowStartStyles}>
        <Checkbox id="terms-2" defaultChecked />
        <div mix={textStackStyles}>
          <Label htmlFor="terms-2">Accept terms and conditions</Label>
          <p mix={mutedStyles}>By clicking this checkbox, you agree to the terms and conditions.</p>
        </div>
      </div>
      <div mix={rowStartStyles}>
        <Checkbox id="toggle" disabled />
        <Label htmlFor="toggle">Enable notifications</Label>
      </div>
      <Label mix={cardStyles}>
        <Checkbox id="toggle-2" defaultChecked mix={blueCheckboxStyles} />
        <div mix={cardTextStyles}>
          <p mix={cardTitleStyles}>Enable notifications</p>
          <p mix={mutedStyles}>You can enable or disable notifications at any time.</p>
        </div>
      </Label>
    </div>
  )
}
