import type { Handle, RemixNode } from 'remix/ui'
import { css, on } from 'remix/ui'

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

interface TooltipState {
  readonly open: boolean
  setOpen(open: boolean): void
}

const rootStyles = css({ position: 'relative', display: 'inline-flex' })
const triggerStyles = css({ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' })
const contentStyles = css({
  position: 'absolute',
  zIndex: 50,
  width: 'max-content',
  maxWidth: '220px',
  padding: '6px 10px',
  borderRadius: 'calc(var(--radius) - 2px)',
  backgroundColor: 'var(--primary)',
  color: 'var(--primary-foreground)',
  fontSize: '12px',
  lineHeight: 1.4,
  boxShadow: '0 6px 18px rgba(0, 0, 0, 0.18)',
  pointerEvents: 'none',
})

const sideStyles = {
  top: css({ left: '50%', bottom: '100%', transform: 'translateX(-50%)' }),
  bottom: css({ left: '50%', top: '100%', transform: 'translateX(-50%)' }),
  left: css({ right: '100%', top: '50%', transform: 'translateY(-50%)' }),
  right: css({ left: '100%', top: '50%', transform: 'translateY(-50%)' }),
}

export function TooltipRoot(handle: Handle<TooltipProps, TooltipState>) {
  let open = false
  let state: TooltipState = {
    get open() {
      return open
    },
    setOpen(nextOpen) {
      if (open === nextOpen) return
      open = nextOpen
      void handle.update()
    },
  }
  handle.context.set(state)
  return () => <span mix={rootStyles}>{handle.props.children}</span>
}

export function TooltipTrigger(handle: Handle<TooltipTriggerProps>) {
  let state = handle.context.get(TooltipRoot)
  return () => (
    <span
      mix={[
        triggerStyles,
        on('pointerenter', () => state.setOpen(true)),
        on('pointerleave', () => state.setOpen(false)),
        on('focusin', () => state.setOpen(true)),
        on('focusout', () => state.setOpen(false)),
      ]}
    >
      {handle.props.children}
    </span>
  )
}

export function TooltipContent(handle: Handle<TooltipContentProps>) {
  let state = handle.context.get(TooltipRoot)
  return () => {
    if (!state.open) return null
    let { children, side = 'top', sideOffset = 8 } = handle.props
    let marginProperty = side === 'top' || side === 'bottom' ? 'marginBlock' : 'marginInline'
    return (
      <span role="tooltip" mix={[contentStyles, sideStyles[side]]} style={{ [marginProperty]: `${sideOffset}px` }}>
        {children}
      </span>
    )
  }
}

export { triggerStyles as tooltipTriggerStyles }
export { contentStyles as tooltipContentStyles }
