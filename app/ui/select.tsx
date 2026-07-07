import { Select, Option } from 'remix/ui/select'
import { onSelectChange } from 'remix/ui/select/primitives'
import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface SelectTriggerProps {
  children?: RemixNode
}

export interface SelectContentProps {
  children?: RemixNode
}

export interface SelectItemProps {
  label: string
  value: string
  disabled?: boolean
  children?: RemixNode
}

const triggerStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  height: '40px',
  padding: '10px 12px',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--input)',
  backgroundColor: 'transparent',
  fontSize: '14px',
  cursor: 'pointer',
  outline: 'none',
  transition: 'border-color 150ms ease',
  '&:hover': { borderColor: 'var(--ring)' },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
  '& svg': { width: '16px', height: '16px', opacity: 0.5 },
})

const selectStyles = css({
  display: 'grid',
  gap: '6px',
})

const labelStyles = css({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1,
})

const placeholderStyles = css({
  color: 'var(--muted-foreground)',
})

export interface SelectFieldProps {
  label?: string
  placeholder?: string
  name?: string
  defaultValue?: string
  disabled?: boolean
  children?: RemixNode
  onChange?: (value: string, label: string) => void
}

export function SelectField(handle: Handle<SelectFieldProps>) {
  return () => {
    let { label, placeholder, name, defaultValue, disabled, children, onChange } = handle.props

    return (
      <div mix={selectStyles}>
        {label && <label mix={labelStyles}>{label}</label>}
        <Select
          defaultLabel={placeholder ?? ''}
          defaultValue={defaultValue}
          name={name}
          disabled={disabled}
          mix={[
            triggerStyles,
            onChange
              ? onSelectChange((event) => {
                  if (event.value && event.label) {
                    onChange(event.value, event.label)
                  }
                })
              : undefined,
          ]}
        >
          {children}
        </Select>
      </div>
    )
  }
}

export { Select, Option }
