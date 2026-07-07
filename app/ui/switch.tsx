import type { Handle } from 'remix/ui'
import { css } from 'remix/ui'
import toggle from 'remix/ui/toggle'

export interface SwitchProps {
  checked?: boolean
  disabled?: boolean
  name?: string
  id?: string
  size?: 'default' | 'sm'
}

const switchTrackStyles = css({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  width: '44px',
  height: '24px',
  borderRadius: '12px',
  backgroundColor: 'var(--input)',
  cursor: 'pointer',
  transition: 'background-color 150ms ease',
  '&:checked': { backgroundColor: 'var(--primary)' },
  '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
})

const switchThumbStyles = css({
  position: 'absolute',
  left: '2px',
  width: '20px',
  height: '20px',
  borderRadius: '50%',
  backgroundColor: 'background',
  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  transition: 'transform 150ms ease',
  pointerEvents: 'none',
  '& [data-checked="true"]': { transform: 'translateX(20px)' },
})

const smStyles = css({
  width: '36px',
  height: '20px',
  borderRadius: '10px',
  '& [data-thumb="true"]': { width: '16px', height: '16px' },
})

export function Switch(handle: Handle<SwitchProps>) {
  return () => {
    let { checked, disabled, name, id, size = 'default' } = handle.props

    return (
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        name={name}
        id={id}
        data-size={size}
        mix={[toggle(), switchTrackStyles, size === 'sm' ? smStyles : undefined]}
      />
    )
  }
}
