import { MenuItem, MenuList } from 'remix/ui/menu'
import { onMenuSelect } from 'remix/ui/menu/primitives'
import * as menu from 'remix/ui/menu/primitives'
import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface ContextMenuProps {
  label?: string
  children?: RemixNode
  onSelect?: (name: string, value: string) => void
}

export interface ContextMenuItemProps {
  name: string
  value?: string
  disabled?: boolean
  checked?: boolean
  type?: 'checkbox' | 'radio'
  label?: string
  children?: RemixNode
}

const triggerStyles = css({
  cursor: 'context-menu',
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

export function ContextMenu(handle: Handle<ContextMenuProps>) {
  return () => {
    let { label, children, onSelect } = handle.props
    return (
      <menu.Context label={label}>
        <div
          mix={
            onSelect
              ? onMenuSelect((event) => onSelect(event.item.name, event.item.value ?? ''))
              : undefined
          }
        >
          {children}
        </div>
      </menu.Context>
    )
  }
}

export function ContextMenuItem(handle: Handle<ContextMenuItemProps>) {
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

export function ContextMenuTrigger(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { children } = handle.props
    return <div mix={[triggerStyles, menu.contextTrigger()]}>{children}</div>
  }
}

export function ContextMenuSeparator() {
  return () => <hr mix={separatorStyles} />
}

export { MenuList }
export { popoverStyles as contextMenuPopoverStyles }
export { listStyles as contextMenuListStyles }
export { itemStyles as contextMenuItemStyles }
