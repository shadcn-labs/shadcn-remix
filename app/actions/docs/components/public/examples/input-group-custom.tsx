import { css } from 'remix/component'

import { InputGroup, InputGroupAddon, InputGroupButton } from '#app/ui/input-group.tsx'

const gridStyles = css({ display: 'grid', width: '100%', maxWidth: '24rem', gap: '1.5rem' })
// shadcn uses react-textarea-autosize; a native textarea with `field-sizing: content` grows the same way.
const autosizeStyles = css({
  display: 'flex',
  fieldSizing: 'content',
  minHeight: '4rem',
  width: '100%',
  resize: 'none',
  borderRadius: 'calc(var(--radius) - 2px)',
  backgroundColor: 'transparent',
  paddingInline: '0.75rem',
  paddingBlock: '0.625rem',
  fontSize: '1rem',
  lineHeight: 1.5,
  transitionProperty: 'color, box-shadow',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '150ms',
  outlineStyle: 'none',
  '@media (min-width: 48rem)': { fontSize: '0.875rem', lineHeight: 'calc(1.25 / 0.875)' },
})
const pushRight = css({ marginLeft: 'auto' })

export function InputGroupCustom() {
  return () => (
    <div mix={gridStyles}>
      <InputGroup>
        <textarea
          data-slot="input-group-control"
          placeholder="Autoresize textarea..."
          mix={autosizeStyles}
        />
        <InputGroupAddon align="block-end">
          <InputGroupButton size="sm" variant="default" mix={pushRight}>
            Submit
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
