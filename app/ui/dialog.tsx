import type { Handle, RemixNode } from 'remix/ui'
import { css, on, ref } from 'remix/ui'

export interface DialogProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children?: RemixNode
}

export interface DialogTriggerProps {
  children?: RemixNode
}

export interface DialogContentProps {
  children?: RemixNode
  ariaLabel?: string
}

interface DialogState {
  readonly open: boolean
  setOpen(open: boolean): void
}

const contentStyles = css({
  width: 'calc(100% - 32px)',
  maxWidth: '480px',
  maxHeight: '85dvh',
  overflow: 'auto',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  padding: '24px',
  boxShadow: '0 24px 70px rgba(0, 0, 0, 0.28)',
  outline: 'none',
  '&::backdrop': {
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    backdropFilter: 'blur(2px)',
  },
})

const headerStyles = css({ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' })
const titleStyles = css({ fontSize: '18px', fontWeight: 600, lineHeight: 1.3, margin: 0 })
const descriptionStyles = css({ fontSize: '14px', lineHeight: 1.55, color: 'var(--muted-foreground)', margin: 0 })
const footerStyles = css({ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '24px' })

const closeStyles = css({
  position: 'absolute',
  top: '16px',
  right: '16px',
  minWidth: '28px',
  height: '28px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'var(--radius)',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  border: 'none',
  color: 'var(--muted-foreground)',
  outline: 'none',
  '&:hover': { backgroundColor: 'var(--accent)', color: 'var(--foreground)' },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
})

const triggerStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '40px',
  padding: '0 16px',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--background)',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 500,
  '&:hover': { backgroundColor: 'var(--accent)' },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
})

const overlayStyles = css({ backgroundColor: 'rgba(0, 0, 0, 0.55)' })

export function Dialog(handle: Handle<DialogProps, DialogState>) {
  let internalOpen = handle.props.defaultOpen ?? handle.props.open ?? false
  let state: DialogState = {
    get open() {
      return handle.props.open ?? internalOpen
    },
    setOpen(open) {
      if (handle.props.open === undefined) {
        internalOpen = open
        void handle.update()
      }
      handle.props.onOpenChange?.(open)
    },
  }
  handle.context.set(state)

  return () => <>{handle.props.children}</>
}

export function DialogTrigger(handle: Handle<DialogTriggerProps>) {
  let state = handle.context.get(Dialog)
  return () => (
    <button type="button" aria-haspopup="dialog" aria-expanded={state.open} mix={[triggerStyles, on('click', () => state.setOpen(true))]}>
      {handle.props.children}
    </button>
  )
}

export function DialogContent(handle: Handle<DialogContentProps>) {
  let state = handle.context.get(Dialog)
  return () => {
    if (!state.open) return null
    return (
      <dialog
        aria-label={handle.props.ariaLabel ?? 'Dialog'}
        mix={[
          contentStyles,
          ref((node: HTMLDialogElement) => {
            if (!node.open) node.showModal()
          }),
          on('cancel', (event) => {
            event.preventDefault()
            state.setOpen(false)
          }),
          on('close', () => state.setOpen(false)),
          on('click', (event) => {
            if (event.target === event.currentTarget) state.setOpen(false)
          }),
        ]}
      >
        {handle.props.children}
        <button type="button" mix={[closeStyles, on('click', () => state.setOpen(false))]} aria-label="Close dialog">
          <span aria-hidden="true">×</span>
        </button>
      </dialog>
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
  let state = handle.context.get(Dialog)
  return () => (
    <button type="button" mix={[triggerStyles, on('click', () => state.setOpen(false))]}>
      {handle.props.children}
    </button>
  )
}

export { overlayStyles as dialogOverlayStyles, contentStyles as dialogContentStyles, headerStyles as dialogHeaderStyles, titleStyles as dialogTitleStyles, descriptionStyles as dialogDescriptionStyles, footerStyles as dialogFooterStyles, closeStyles as dialogCloseStyles }
