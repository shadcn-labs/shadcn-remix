import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'
import radio from 'remix/ui/radio'

export interface RadioGroupProps {
  name: string
  value?: string
  children?: RemixNode
  disabled?: boolean
}

export interface RadioItemProps {
  value: string
  disabled?: boolean
  id?: string
  children?: RemixNode
}

const groupStyles = css({
  display: 'grid',
  gap: '10px',
})

const itemStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  lineHeight: 1,
  '&[data-disabled="true"]': { cursor: 'not-allowed', opacity: 0.5 },
})

const radioInputStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '16px',
  height: '16px',
  borderRadius: '50%',
  border: '1px solid var(--primary)',
  backgroundColor: 'transparent',
  cursor: 'pointer',
  transition: 'background-color 150ms ease, border-color 150ms ease',
  '&:checked': { borderColor: 'var(--primary)', borderWidth: '4px' },
  '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
})

export function RadioGroup(handle: Handle<RadioGroupProps>) {
  return () => {
    let { name, children, disabled } = handle.props
    return (
      <fieldset disabled={disabled} mix={groupStyles} data-role="radiogroup">
        {children}
      </fieldset>
    )
  }
}

export function RadioItem(handle: Handle<RadioItemProps>) {
  return () => {
    let { value, disabled, id, children } = handle.props
    return (
      <label mix={itemStyles}>
        <input
          type="radio"
          name={undefined}
          value={value}
          disabled={disabled}
          id={id}
          mix={[radio(), radioInputStyles]}
        />
        {children}
      </label>
    )
  }
}
