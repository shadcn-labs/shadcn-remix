import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'
import input from 'remix/ui/input'

export interface InputGroupProps {
  children?: RemixNode
}

const rootStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--input)',
  backgroundColor: 'transparent',
  transition: 'border-color 150ms ease',
  '&:focus-within': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '& > svg': { width: '16px', height: '16px', marginLeft: '12px', color: 'var(--muted-foreground)', flexShrink: 0 },
})

const fieldStyles = css({
  flex: 1,
  height: '38px',
  border: 'none',
  backgroundColor: 'transparent',
  fontSize: '14px',
  paddingLeft: '4px',
  paddingRight: '12px',
  outline: 'none',
  '&::placeholder': { color: 'var(--muted-foreground)' },
  '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
})

export function InputGroup(handle: Handle<InputGroupProps>) {
  return () => {
    let { children } = handle.props
    return <div mix={[input.root(), rootStyles]}>{children}</div>
  }
}

export function InputField(handle: Handle<{ placeholder?: string; type?: string; name?: string; disabled?: boolean; id?: string }>) {
  return () => {
    let { placeholder, type = 'text', name, disabled, id } = handle.props
    return (
      <input
        type={type as 'text'}
        placeholder={placeholder}
        name={name}
        disabled={disabled}
        id={id}
        mix={[input.field(), fieldStyles]}
      />
    )
  }
}
