import { Combobox, ComboboxOption } from 'remix/ui/combobox'
import { onComboboxChange } from 'remix/ui/combobox/primitives'
import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface ComboboxFieldProps {
  name?: string
  placeholder?: string
  inputId?: string
  defaultValue?: string
  disabled?: boolean
  children?: RemixNode
  onChange?: (value: string | null, label: string | null) => void
}

const comboboxStyles = css({
  display: 'grid',
  gap: '6px',
})

const labelStyles = css({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1,
})

const inputStyles = css({
  display: 'flex',
  width: '100%',
  height: '40px',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--input)',
  backgroundColor: 'transparent',
  paddingLeft: '12px',
  paddingRight: '12px',
  fontSize: '14px',
  outline: 'none',
  '&::placeholder': { color: 'var(--muted-foreground)' },
  '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
})

export function ComboboxField(handle: Handle<ComboboxFieldProps>) {
  return () => {
    let { name, placeholder, inputId, defaultValue, disabled, children, onChange } = handle.props

    return (
      <div mix={comboboxStyles}>
        <Combobox
          inputId={inputId}
          name={name}
          placeholder={placeholder}
          defaultValue={defaultValue}
          disabled={disabled}
          mix={[
            inputStyles,
            onChange
              ? onComboboxChange((event) => {
                  onChange(event.value, event.label)
                })
              : undefined,
          ]}
        >
          {children}
        </Combobox>
      </div>
    )
  }
}

export { Combobox, ComboboxOption }
