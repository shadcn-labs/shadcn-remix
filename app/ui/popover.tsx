import * as popover from 'remix/ui/popover'
import type { Handle, RemixNode } from 'remix/ui'
import { css, on } from 'remix/ui'

export interface PopoverProps {
  children?: RemixNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export interface PopoverTriggerProps {
  children?: RemixNode
}

export interface PopoverContentProps {
  children?: RemixNode
  align?: 'start' | 'center' | 'end'
  sideOffset?: number
}

interface PopoverState {
  readonly open: boolean
  setOpen(open: boolean): void
}

const triggerStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '40px',
  padding: '0 16px',
  cursor: 'pointer',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius)',
  backgroundColor: 'var(--background)',
  fontSize: '14px',
  fontWeight: 500,
  outline: 'none',
  '&:hover': { backgroundColor: 'var(--accent)' },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
})

const contentStyles = css({
  minWidth: '220px',
  maxWidth: '320px',
  backgroundColor: 'var(--popover)',
  color: 'var(--popover-foreground)',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  padding: '16px',
  boxShadow: '0 12px 32px rgba(0, 0, 0, 0.16)',
  outline: 'none',
  zIndex: 50,
})

export function PopoverRoot(handle: Handle<PopoverProps, PopoverState>) {
  let internalOpen = handle.props.defaultOpen ?? handle.props.open ?? false
  let state: PopoverState = {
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
  return () => <popover.Context>{handle.props.children}</popover.Context>
}

export function PopoverTrigger(handle: Handle<PopoverTriggerProps>) {
  let state = handle.context.get(PopoverRoot)
  return () => (
    <button
      type="button"
      aria-expanded={state.open}
      mix={[
        triggerStyles,
        popover.anchor({ placement: 'bottom-start' }),
        popover.focusOnHide(),
        on('click', () => state.setOpen(!state.open)),
      ]}
    >
      {handle.props.children}
    </button>
  )
}

export function PopoverContent(handle: Handle<PopoverContentProps>) {
  let state = handle.context.get(PopoverRoot)
  return () => (
    <div
      tabIndex={-1}
      data-align={handle.props.align ?? 'start'}
      style={{ marginTop: `${handle.props.sideOffset ?? 8}px` }}
      mix={[
        contentStyles,
        popover.focusOnShow(),
        popover.surface({
          open: state.open,
          onHide() {
            state.setOpen(false)
          },
        }),
      ]}
    >
      {handle.props.children}
    </div>
  )
}

export { popover }
export { triggerStyles as popoverTriggerStyles }
export { contentStyles as popoverContentStyles }
