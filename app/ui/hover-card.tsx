import * as popover from 'remix/ui/popover'
import type { Handle, RemixNode } from 'remix/ui'
import { css, on } from 'remix/ui'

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

interface HoverCardState {
  readonly open: boolean
  openCard(): void
  scheduleClose(): void
}

const triggerStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  color: 'var(--brand)',
  fontWeight: 500,
  textDecoration: 'underline',
  textUnderlineOffset: '4px',
  outline: 'none',
})

const contentStyles = css({
  width: '320px',
  backgroundColor: 'var(--popover)',
  color: 'var(--popover-foreground)',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  padding: '16px',
  boxShadow: '0 12px 32px rgba(0, 0, 0, 0.16)',
  outline: 'none',
  zIndex: 50,
})

export function HoverCardRoot(handle: Handle<HoverCardProps, HoverCardState>) {
  let open = false
  let closeTimer: NodeJS.Timeout | undefined
  let state: HoverCardState = {
    get open() {
      return open
    },
    openCard() {
      clearTimeout(closeTimer)
      if (!open) {
        open = true
        void handle.update()
      }
    },
    scheduleClose() {
      clearTimeout(closeTimer)
      closeTimer = setTimeout(() => {
        open = false
        void handle.update()
      }, 120)
    },
  }
  handle.signal.addEventListener('abort', () => clearTimeout(closeTimer))
  handle.context.set(state)
  return () => <popover.Context>{handle.props.children}</popover.Context>
}

export function HoverCardTrigger(handle: Handle<HoverCardTriggerProps>) {
  let state = handle.context.get(HoverCardRoot)
  return () => (
    <span
      tabIndex={0}
      mix={[
        triggerStyles,
        popover.anchor({ placement: 'bottom-start' }),
        popover.focusOnHide(),
        on('pointerenter', () => state.openCard()),
        on('pointerleave', () => state.scheduleClose()),
        on('focusin', () => state.openCard()),
        on('focusout', () => state.scheduleClose()),
      ]}
    >
      {handle.props.children}
    </span>
  )
}

export function HoverCardContent(handle: Handle<HoverCardContentProps>) {
  let state = handle.context.get(HoverCardRoot)
  return () => (
    <div
      tabIndex={-1}
      data-align={handle.props.align ?? 'start'}
      style={{ marginTop: `${handle.props.sideOffset ?? 8}px` }}
      mix={[
        contentStyles,
        popover.surface({ open: state.open, onHide: () => state.scheduleClose() }),
        on('pointerenter', () => state.openCard()),
        on('pointerleave', () => state.scheduleClose()),
      ]}
    >
      {handle.props.children}
    </div>
  )
}

export { triggerStyles as hoverCardTriggerStyles }
export { contentStyles as hoverCardContentStyles }
