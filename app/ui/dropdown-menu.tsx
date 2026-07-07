import { Menu, MenuItem, Submenu, MenuList } from 'remix/ui/menu'
import { onMenuSelect } from 'remix/ui/menu/primitives'
import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface DropdownMenuProps {
  label?: string
  children?: RemixNode
  onSelect?: (name: string, value: string) => void
}

export interface DropdownMenuItemProps {
  name: string
  value?: string
  disabled?: boolean
  checked?: boolean
  type?: 'checkbox' | 'radio'
  label?: string
  children?: RemixNode
}

const triggerStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '40px',
  padding: '10px 16px',
  borderRadius: 'var(--radius)',
  fontSize: '14px',
  fontWeight: 500,
  cursor: 'pointer',
  backgroundColor: 'transparent',
  border: '1px solid var(--input)',
  color: 'var(--foreground)',
  outline: 'none',
  transition: 'background-color 150ms ease',
  '&:hover': { backgroundColor: 'var(--accent)' },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
})

const popoverStyles = css({
  minWidth: '180px',
  backgroundColor: 'var(--popover)',
  color: 'var(--popover-foreground)',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  padding: '4px',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  outline: 'none',
  zIndex: 50,
})

const listStyles = css({
  display: 'grid',
  gap: '2px',
})

const itemStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '8px 12px',
  fontSize: '14px',
  borderRadius: 'calc(var(--radius) - 2px)',
  cursor: 'pointer',
  outline: 'none',
  backgroundColor: 'transparent',
  color: 'var(--foreground)',
  border: 'none',
  width: '100%',
  textAlign: 'left',
  transition: 'background-color 150ms ease',
  '&:hover': { backgroundColor: 'var(--accent)' },
  '&:focus-visible': { backgroundColor: 'var(--accent)' },
  '&[data-disabled="true"]': { cursor: 'not-allowed', opacity: 0.5 },
})

const separatorStyles = css({
  height: '1px',
  backgroundColor: 'var(--border)',
  margin: '4px 0',
})

export function DropdownMenu(handle: Handle<DropdownMenuProps>) {
  return () => {
    let { label, children, onSelect } = handle.props

    return (
      <Menu
        label={label}
        mix={[
          triggerStyles,
            onSelect
            ? onMenuSelect((event) => {
                onSelect(event.item.name, event.item.value ?? '')
              })
            : undefined,
        ]}
      >
        {children}
      </Menu>
    )
  }
}

export function DropdownMenuItem(handle: Handle<DropdownMenuItemProps>) {
  return () => {
    let { name, value, disabled, checked, type, label, children } = handle.props

    return (
      <MenuItem
        name={name}
        value={value}
        disabled={disabled}
        checked={checked}
        type={type as 'checkbox' | 'radio' | undefined}
        label={label}
        mix={itemStyles}
      >
        {children}
      </MenuItem>
    )
  }
}

export function DropdownMenuSeparator() {
  return () => <hr mix={separatorStyles} />
}

export { Menu, MenuItem, Submenu, MenuList }
export { triggerStyles as dropdownMenuTriggerStyles }
export { popoverStyles as dropdownMenuPopoverStyles }
export { listStyles as dropdownMenuListStyles }
export { itemStyles as dropdownMenuItemStyles }
