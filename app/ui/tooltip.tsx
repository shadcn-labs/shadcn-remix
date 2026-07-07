import * as popover from 'remix/ui/popover'
import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface TooltipProps {
  children?: RemixNode
}

export interface TooltipTriggerProps {
  children?: RemixNode
}

export interface TooltipContentProps {
  children?: RemixNode
  side?: 'top' | 'bottom' | 'left' | 'right'
  sideOffset?: number
}

const triggerStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
})

const contentStyles = css({
  maxWidth: '200px',
  padding: '6px 12px',
  borderRadius: 'var(--radius)',
  backgroundColor: 'var(--primary)',
  color: 'var(--primary-foreground)',
  fontSize: '12px',
  lineHeight: 1.4,
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  outline: 'none',
  zIndex: 50,
})

export function TooltipRoot(handle: Handle<TooltipProps>) {
  return () => {
    let { children } = handle.props
    return <popover.Context>{children}</popover.Context>
  }
}

export function TooltipTrigger(handle: Handle<TooltipTriggerProps>) {
  return () => {
    let { children } = handle.props
    return (
      <span
        mix={[triggerStyles, popover.anchor({ placement: 'top' })]}
      >
        {children}
      </span>
    )
  }
}

export function TooltipContent(handle: Handle<TooltipContentProps>) {
  return () => {
    let { children } = handle.props
    return (
      <div mix={contentStyles}>
        {children}
      </div>
    )
  }
}

export { triggerStyles as tooltipTriggerStyles }
export { contentStyles as tooltipContentStyles }
