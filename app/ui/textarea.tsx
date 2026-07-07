import type { Handle } from 'remix/ui'
import { css } from 'remix/ui'

export interface TextareaProps {
  placeholder?: string
  value?: string
  name?: string
  disabled?: boolean
  required?: boolean
  id?: string
  rows?: number
  defaultValue?: string
}

const textareaStyles = css({
  display: 'flex',
  width: '100%',
  minHeight: '80px',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--input)',
  backgroundColor: 'transparent',
  padding: '8px 12px',
  fontSize: '14px',
  lineHeight: 1.5,
  resize: 'vertical',
  '&::placeholder': { color: 'var(--muted-foreground)' },
  '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
})

export function Textarea(handle: Handle<TextareaProps>) {
  return () => {
    let { placeholder, value, name, disabled, required, id, rows, defaultValue } = handle.props

    return (
      <textarea
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        name={name}
        disabled={disabled}
        required={required}
        id={id}
        rows={rows}
        mix={textareaStyles}
      />
    )
  }
}
