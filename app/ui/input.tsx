import type { Handle } from 'remix/ui'
import { css } from 'remix/ui'
import input from 'remix/ui/input'

export interface InputProps {
  type?: string
  placeholder?: string
  value?: string
  name?: string
  disabled?: boolean
  required?: boolean
  id?: string
  defaultValue?: string
}

const inputStyles = css({
  display: 'flex',
  width: '100%',
  height: '40px',
  borderRadius: 'var(--radius)',
  fontSize: '14px',
  backgroundColor: 'transparent',
  paddingLeft: '12px',
  paddingRight: '12px',
  '&::placeholder': { color: 'var(--muted-foreground)' },
  '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
})

export function Input(handle: Handle<InputProps>) {
  return () => {
    let { type = 'text', placeholder, value, name, disabled, required, id, defaultValue } = handle.props

    return (
      <input
        type={type as 'text'}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        name={name}
        disabled={disabled}
        required={required}
        id={id}
        mix={[input(), inputStyles]}
      />
    )
  }
}
