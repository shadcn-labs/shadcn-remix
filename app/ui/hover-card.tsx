import * as popover from 'remix/ui/popover'
import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface HoverCardProps {
  children?: RemixNode
}

export interface HoverCardTriggerProps {
  children?: RemixNode
}

export interface HoverCardContentProps {
  children?: RemixNode
  align?: 'start' | 'center' | 'end'
  sideOffset?: number
}

const triggerStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  outline: 'none',
})

const contentStyles = css({
  width: '320px',
  backgroundColor: 'var(--popover)',
  color: 'var(--popover-foreground)',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  padding: '16px',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  outline: 'none',
  zIndex: 50,
})

export function HoverCardRoot(handle: Handle<HoverCardProps>) {
  return () => {
    let { children } = handle.props
    return <popover.Context>{children}</popover.Context>
  }
}

export function HoverCardTrigger(handle: Handle<HoverCardTriggerProps>) {
  return () => {
    let { children } = handle.props
    return (
      <a
        mix={[triggerStyles, popover.anchor({ placement: 'bottom-start' })]}
      >
        {children}
      </a>
    )
  }
}

export function HoverCardContent(handle: Handle<HoverCardContentProps>) {
  return () => {
    let { children } = handle.props
    return (
      <div mix={contentStyles}>
        {children}
      </div>
    )
  }
}

export { triggerStyles as hoverCardTriggerStyles }
export { contentStyles as hoverCardContentStyles }
