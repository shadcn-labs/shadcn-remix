import type { Handle } from 'remix/ui'
import { css } from 'remix/ui'
import checkbox from 'remix/ui/checkbox'

export interface CheckboxProps {
  checked?: boolean
  disabled?: boolean
  name?: string
  value?: string
  id?: string
}

const checkboxStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '16px',
  height: '16px',
  borderRadius: '4px',
  border: '1px solid var(--primary)',
  backgroundColor: 'transparent',
  cursor: 'pointer',
  transition: 'background-color 150ms ease, border-color 150ms ease',
  '&:checked': { backgroundColor: 'var(--primary)', borderColor: 'var(--primary)' },
  '&:indeterminate': { backgroundColor: 'var(--primary)', borderColor: 'var(--primary)' },
  '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '& svg': { width: '10px', height: '10px', color: 'var(--primary-foreground)' },
})

const wrapperStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  cursor: 'pointer',
  '&[data-disabled="true"]': { cursor: 'not-allowed', opacity: 0.5 },
})

export function Checkbox(handle: Handle<CheckboxProps>) {
  return () => {
    let { checked, disabled, name, value, id } = handle.props

    return (
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        name={name}
        value={value}
        id={id}
        mix={[checkbox(), checkboxStyles]}
      />
    )
  }
}

export function CheckboxLabel(handle: Handle<{ children: import('remix/ui').RemixNode; htmlFor?: string }>) {
  return () => {
    let { children, htmlFor } = handle.props
    return (
      <label htmlFor={htmlFor} mix={wrapperStyles}>
        {children}
      </label>
    )
  }
}
