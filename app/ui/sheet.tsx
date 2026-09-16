import type { Handle, RemixNode } from 'remix/ui'
import { css, on, ref } from 'remix/ui'

export interface SheetProps {
  children?: RemixNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export interface SheetTriggerProps {
  children?: RemixNode
}

export interface SheetContentProps {
  children?: RemixNode
  side?: 'top' | 'bottom' | 'left' | 'right'
  ariaLabel?: string
}

interface SheetState {
  readonly open: boolean
  setOpen(open: boolean): void
}

const sideStyles = {
  top: css({ inset: '0 0 auto 0', width: '100%', maxWidth: 'none', borderBottom: '1px solid var(--border)' }),
  bottom: css({ inset: 'auto 0 0 0', width: '100%', maxWidth: 'none', borderTop: '1px solid var(--border)' }),
  left: css({ inset: '0 auto 0 0', width: 'min(400px, 90vw)', maxWidth: 'none', height: '100dvh', borderRight: '1px solid var(--border)' }),
  right: css({ inset: '0 0 0 auto', width: 'min(400px, 90vw)', maxWidth: 'none', height: '100dvh', borderLeft: '1px solid var(--border)' }),
}

const sheetStyles = css({
  margin: 0,
  padding: '24px',
  border: 0,
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  boxShadow: '0 0 60px rgba(0, 0, 0, 0.22)',
  outline: 'none',
  overflow: 'auto',
  '&::backdrop': { backgroundColor: 'rgba(0, 0, 0, 0.5)', backdropFilter: 'blur(2px)' },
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

const closeStyles = css({
  position: 'absolute',
  top: '16px',
  right: '16px',
  width: '30px',
  height: '30px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'var(--radius)',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  border: 'none',
  color: 'var(--muted-foreground)',
  '&:hover': { backgroundColor: 'var(--accent)', color: 'var(--foreground)' },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
})

const overlayStyles = css({ backgroundColor: 'rgba(0, 0, 0, 0.5)' })

export function Sheet(handle: Handle<SheetProps, SheetState>) {
  let internalOpen = handle.props.defaultOpen ?? handle.props.open ?? false
  let state: SheetState = {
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

export function SheetTrigger(handle: Handle<SheetTriggerProps>) {
  let state = handle.context.get(Sheet)
  return () => (
    <button type="button" aria-haspopup="dialog" aria-expanded={state.open} mix={[triggerStyles, on('click', () => state.setOpen(true))]}>
      {handle.props.children}
    </button>
  )
}

export function SheetContent(handle: Handle<SheetContentProps>) {
  let state = handle.context.get(Sheet)
  return () => {
    if (!state.open) return null
    let { side = 'right', children, ariaLabel = 'Sheet' } = handle.props
    return (
      <dialog
        aria-label={ariaLabel}
        mix={[
          sheetStyles,
          sideStyles[side],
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
        {children}
        <button type="button" mix={[closeStyles, on('click', () => state.setOpen(false))]} aria-label="Close sheet">
          <span aria-hidden="true">×</span>
        </button>
      </dialog>
    )
  }
}

export function SheetClose(handle: Handle<{ children?: RemixNode }>) {
  let state = handle.context.get(Sheet)
  return () => (
    <button type="button" mix={[triggerStyles, on('click', () => state.setOpen(false))]}>
      {handle.props.children}
    </button>
  )
}

export { sheetStyles, triggerStyles as sheetTriggerStyles, closeStyles as sheetCloseStyles, overlayStyles as sheetOverlayStyles }
