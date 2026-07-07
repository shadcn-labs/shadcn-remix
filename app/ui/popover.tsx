import * as popover from 'remix/ui/popover'
import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface PopoverProps {
  children?: RemixNode
}

export interface PopoverTriggerProps {
  children?: RemixNode
}

export interface PopoverContentProps {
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
  minWidth: '180px',
  backgroundColor: 'var(--popover)',
  color: 'var(--popover-foreground)',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  padding: '16px',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  outline: 'none',
  zIndex: 50,
})

export function PopoverRoot(handle: Handle<PopoverProps>) {
  return () => {
    let { children } = handle.props
    return <popover.Context>{children}</popover.Context>
  }
}

export function PopoverTrigger(handle: Handle<PopoverTriggerProps>) {
  return () => {
    let { children } = handle.props
    return (
      <button
        type="button"
        mix={[triggerStyles, popover.anchor({ placement: 'bottom-start' })]}
      >
        {children}
      </button>
    )
  }
}

export function PopoverContent(handle: Handle<PopoverContentProps>) {
  return () => {
    let { children } = handle.props
    return (
      <div mix={contentStyles}>
        {children}
      </div>
    )
  }
}

export { popover }
export { triggerStyles as popoverTriggerStyles }
export { contentStyles as popoverContentStyles }
