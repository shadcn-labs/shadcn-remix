import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface ToggleGroupProps {
  children?: RemixNode
  value?: string[]
  type?: 'single' | 'multiple'
  disabled?: boolean
  onValueChange?: (value: string[]) => void
}

export interface ToggleGroupItemProps {
  value: string
  disabled?: boolean
  children?: RemixNode
}

const groupStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '1px',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  backgroundColor: 'transparent',
  padding: '1px',
})

const itemStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '32px',
  minWidth: '32px',
  padding: '0 8px',
  borderRadius: 'calc(var(--radius) - 2px)',
  fontSize: '13px',
  fontWeight: 500,
  cursor: 'pointer',
  backgroundColor: 'transparent',
  border: 'none',
  color: 'var(--muted-foreground)',
  outline: 'none',
  transition: 'background-color 150ms ease, color 150ms ease',
  '&:hover': { backgroundColor: 'var(--muted)', color: 'var(--foreground)' },
  '&[data-state="on"]': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
  '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '& svg': { width: '14px', height: '14px' },
})

export function ToggleGroup(handle: Handle<ToggleGroupProps>) {
  return () => {
    let { children } = handle.props
    return <div role="group" mix={groupStyles}>{children}</div>
  }
}

export function ToggleGroupItem(handle: Handle<ToggleGroupItemProps>) {
  return () => {
    let { value, disabled, children } = handle.props
    return (
      <button
        type="button"
        aria-pressed="false"
        data-state="off"
        value={value}
        disabled={disabled}
        mix={itemStyles}
      >
        {children}
      </button>
    )
  }
}

export { groupStyles as toggleGroupStyles, itemStyles as toggleGroupItemStyles }
