import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface SidebarProps {
  children?: RemixNode
  side?: 'left' | 'right'
  collapsed?: boolean
}

const sidebarStyles = css({
  display: 'flex',
  flexDirection: 'column',
  width: '260px',
  minHeight: '320px',
  borderRight: '1px solid var(--sidebar-border)',
  backgroundColor: 'var(--sidebar-background)',
  color: 'var(--sidebar-foreground)',
  flexShrink: 0,
  overflow: 'auto',
  transition: 'width 200ms ease',
})

const collapsedStyles = css({
  width: '64px',
})
const rightSideStyles = css({
  borderRight: 0,
  borderLeft: '1px solid var(--sidebar-border)',
})


const headerStyles = css({
  display: 'flex',
  alignItems: 'center',
  padding: '16px',
  borderBottom: '1px solid var(--border)',
})

const contentStyles = css({
  flex: 1,
  overflow: 'auto',
  padding: '8px',
})

const footerStyles = css({
  padding: '8px',
  borderTop: '1px solid var(--border)',
})

const groupStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
  padding: '4px 0',
})

const groupLabelStyles = css({
  padding: '8px 12px 4px',
  fontSize: '11px',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
})

const itemStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '8px 12px',
  borderRadius: 'var(--radius)',
  fontSize: '14px',
  color: 'var(--muted-foreground)',
  textDecoration: 'none',
  transition: 'background-color 150ms ease, color 150ms ease',
  cursor: 'pointer',
  outline: 'none',
  '&:hover': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '&[data-active="true"]': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)', fontWeight: 500 },
})

const itemIconStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '16px',
  height: '16px',
  flexShrink: 0,
})

export function Sidebar(handle: Handle<SidebarProps>) {
  return () => {
    let { children, collapsed, side = 'left' } = handle.props
    return (
      <aside
        mix={[
          sidebarStyles,
          collapsed ? collapsedStyles : undefined,
          side === 'right' ? rightSideStyles : undefined,
        ]}
      >
        {children}
      </aside>
    )
  }
}

export function SidebarHeader(handle: Handle<{ children?: RemixNode }>) {
  return () => <div mix={headerStyles}>{handle.props.children}</div>
}

export function SidebarContent(handle: Handle<{ children?: RemixNode }>) {
  return () => <div mix={contentStyles}>{handle.props.children}</div>
}

export function SidebarFooter(handle: Handle<{ children?: RemixNode }>) {
  return () => <div mix={footerStyles}>{handle.props.children}</div>
}

export function SidebarGroup(handle: Handle<{ children?: RemixNode }>) {
  return () => <div mix={groupStyles}>{handle.props.children}</div>
}

export function SidebarGroupLabel(handle: Handle<{ children?: RemixNode }>) {
  return () => <div mix={groupLabelStyles}>{handle.props.children}</div>
}

export function SidebarItem(handle: Handle<{ children?: RemixNode; active?: boolean; href?: string }>) {
  return () => {
    let { children, active, href } = handle.props
    let Tag: 'a' | 'div' = href ? 'a' : 'div'
    return (
      <Tag
        href={href}
        data-active={active ? 'true' : undefined}
        mix={itemStyles}
      >
        {children}
      </Tag>
    )
  }
}

export function SidebarItemIcon(handle: Handle<{ children?: RemixNode }>) {
  return () => <span mix={itemIconStyles}>{handle.props.children}</span>
}

export { sidebarStyles, headerStyles as sidebarHeaderStyles, contentStyles as sidebarContentStyles, footerStyles as sidebarFooterStyles, itemStyles as sidebarItemStyles }
