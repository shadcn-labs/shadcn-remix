import * as popover from 'remix/ui/popover'
import { on } from 'remix/ui'
import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface SheetProps {
  children?: RemixNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export interface SheetTriggerProps {
  children?: RemixNode
  asChild?: boolean
}

export interface SheetContentProps {
  children?: RemixNode
  side?: 'top' | 'bottom' | 'left' | 'right'
}

const sideStyles = {
  top: css({
    top: 0,
    left: 0,
    right: 0,
    borderBottom: '1px solid var(--border)',
  }),
  bottom: css({
    bottom: 0,
    left: 0,
    right: 0,
    borderTop: '1px solid var(--border)',
  }),
  left: css({
    top: 0,
    left: 0,
    bottom: 0,
    borderRight: '1px solid var(--border)',
  }),
  right: css({
    top: 0,
    right: 0,
    bottom: 0,
    borderLeft: '1px solid var(--border)',
  }),
}

const sheetStyles = css({
  position: 'fixed',
  zIndex: 50,
  backgroundColor: 'var(--background)',
  padding: '16px',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  outline: 'none',
  maxWidth: '100vw',
  overflow: 'auto',
})

const triggerStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
})

const closeStyles = css({
  position: 'absolute',
  top: '16px',
  right: '16px',
  width: '24px',
  height: '24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'var(--radius)',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  border: 'none',
  color: 'var(--muted-foreground)',
  outline: 'none',
  transition: 'background-color 150ms ease',
  '&:hover': { backgroundColor: 'var(--accent)', color: 'var(--foreground)' },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
})

const overlayStyles = css({
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  zIndex: 49,
})

export function Sheet(handle: Handle<SheetProps>) {
  return () => {
    let { children } = handle.props
    return <popover.Context>{children}</popover.Context>
  }
}

export function SheetTrigger(handle: Handle<SheetTriggerProps>) {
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

export function SheetContent(handle: Handle<SheetContentProps>) {
  return () => {
    let { side = 'right', children } = handle.props
    return (
      <>
        <div mix={overlayStyles} />
        <div mix={[sheetStyles, sideStyles[side]]}>
          {children}
          <button type="button" mix={closeStyles} aria-label="Close">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
      </>
    )
  }
}

export function SheetClose(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    return <button type="button" mix={closeStyles}>{handle.props.children}</button>
  }
}

export { sheetStyles, triggerStyles as sheetTriggerStyles, closeStyles as sheetCloseStyles, overlayStyles as sheetOverlayStyles }
