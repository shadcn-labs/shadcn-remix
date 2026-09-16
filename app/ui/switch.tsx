import type { Handle } from 'remix/ui'
import toggle from 'remix/ui/toggle'

export interface SwitchProps {
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  name?: string
  id?: string
  size?: 'default' | 'sm'
  ariaLabel?: string
}

export function Switch(handle: Handle<SwitchProps>) {
  return () => {
    let { checked, defaultChecked, disabled, name, id, size = 'default', ariaLabel } = handle.props
    return (
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        name={name}
        id={id}
        aria-label={ariaLabel}
        mix={toggle({ size: size === 'sm' ? 'md' : 'lg' })}
      />
    )
  }
}
