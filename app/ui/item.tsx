import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface ItemProps {
  children?: RemixNode
  size?: 'default' | 'sm'
}

const sizeStyles = {
  default: css({ padding: '12px 16px' }),
  sm: css({ padding: '8px 12px' }),
}

const itemStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  fontSize: '14px',
  lineHeight: 1.5,
  color: 'var(--foreground)',
  borderRadius: 'var(--radius)',
  transition: 'background-color 150ms ease',
  '&:hover': { backgroundColor: 'var(--muted)' },
})

const iconStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '16px',
  height: '16px',
  flexShrink: 0,
  color: 'var(--muted-foreground)',
})

const contentStyles = css({
  flex: 1,
  minWidth: 0,
})

const descriptionStyles = css({
  fontSize: '13px',
  color: 'var(--muted-foreground)',
  marginTop: '2px',
})

const actionStyles = css({
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
})

export function Item(handle: Handle<ItemProps>) {
  return () => {
    let { size = 'default', children } = handle.props
    return <div mix={[itemStyles, sizeStyles[size]]}>{children}</div>
  }
}

export function ItemIcon(handle: Handle<{ children?: RemixNode }>) {
  return () => <div mix={iconStyles}>{handle.props.children}</div>
}

export function ItemContent(handle: Handle<{ children?: RemixNode }>) {
  return () => <div mix={contentStyles}>{handle.props.children}</div>
}

export function ItemDescription(handle: Handle<{ children?: RemixNode }>) {
  return () => <p mix={descriptionStyles}>{handle.props.children}</p>
}

export function ItemAction(handle: Handle<{ children?: RemixNode }>) {
  return () => <div mix={actionStyles}>{handle.props.children}</div>
}

export { itemStyles, iconStyles as itemIconStyles, contentStyles as itemContentStyles, descriptionStyles as itemDescriptionStyles, actionStyles as itemActionStyles }
