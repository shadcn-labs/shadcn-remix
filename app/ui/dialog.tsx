import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface DialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  children?: RemixNode
}

export interface DialogTriggerProps {
  children?: RemixNode
}

export interface DialogContentProps {
  children?: RemixNode
}

const overlayStyles = css({
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  zIndex: 49,
})

const contentStyles = css({
  position: 'fixed',
  left: '50%',
  top: '50%',
  transform: 'translate(-50%, -50%)',
  zIndex: 50,
  width: '100%',
  maxWidth: '480px',
  maxHeight: '85vh',
  overflow: 'auto',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--background)',
  padding: '24px',
  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  outline: 'none',
})

const headerStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  marginBottom: '16px',
})

const titleStyles = css({
  fontSize: '18px',
  fontWeight: 600,
  lineHeight: 1.3,
  color: 'var(--foreground)',
  margin: 0,
})

const descriptionStyles = css({
  fontSize: '14px',
  color: 'var(--muted-foreground)',
  margin: 0,
})

const footerStyles = css({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '8px',
  marginTop: '24px',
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

const triggerStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
})

export function Dialog(handle: Handle<DialogProps>) {
  return () => {
    let { children } = handle.props
    return <>{children}</>
  }
}

export function DialogTrigger(handle: Handle<DialogTriggerProps>) {
  return () => {
    let { children } = handle.props
    return (
      <button type="button" mix={triggerStyles}>
        {children}
      </button>
    )
  }
}

export function DialogContent(handle: Handle<DialogContentProps>) {
  return () => {
    let { children } = handle.props
    return (
      <>
        <div mix={overlayStyles} />
        <div mix={contentStyles}>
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

export function DialogHeader(handle: Handle<{ children?: RemixNode }>) {
  return () => <div mix={headerStyles}>{handle.props.children}</div>
}

export function DialogTitle(handle: Handle<{ children?: RemixNode }>) {
  return () => <h2 mix={titleStyles}>{handle.props.children}</h2>
}

export function DialogDescription(handle: Handle<{ children?: RemixNode }>) {
  return () => <p mix={descriptionStyles}>{handle.props.children}</p>
}

export function DialogFooter(handle: Handle<{ children?: RemixNode }>) {
  return () => <div mix={footerStyles}>{handle.props.children}</div>
}

export function DialogClose(handle: Handle<{ children?: RemixNode }>) {
  return () => <button type="button" mix={closeStyles}>{handle.props.children}</button>
}

export { overlayStyles as dialogOverlayStyles, contentStyles as dialogContentStyles, headerStyles as dialogHeaderStyles, titleStyles as dialogTitleStyles, descriptionStyles as dialogDescriptionStyles, footerStyles as dialogFooterStyles, closeStyles as dialogCloseStyles }
