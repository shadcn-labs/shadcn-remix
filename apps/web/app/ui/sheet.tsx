import { css, ref, type CSSMixinDescriptor, type Handle, type Props } from 'remix/component'

import { Dialog, DialogClose, DialogOverlay, DialogPortal, DialogTrigger, type DialogProps } from './dialog.tsx'
import { XIcon } from './icons.tsx'

export type SheetSide = 'top' | 'right' | 'bottom' | 'left'

export function Sheet(handle: Handle<DialogProps>) {
  return () => <Dialog {...handle.props} />
}

export function SheetTrigger(handle: Handle<Props<'button'>>) {
  return () => <DialogTrigger data-slot="sheet-trigger" {...handle.props} />
}

export function SheetClose(handle: Handle<Props<'button'>>) {
  return () => <DialogClose data-slot="sheet-close" {...handle.props} />
}

function SheetPortal(handle: Handle<Props<'dialog'>>) {
  return () => <DialogPortal data-slot="sheet-portal" {...handle.props} />
}

function SheetOverlay(handle: Handle<Props<'div'>>) {
  return () => <DialogOverlay data-slot="sheet-overlay" {...handle.props} />
}

const easeInOut = 'cubic-bezier(0.4, 0, 0.2, 1)'

const contentStyles = css({
  position: 'fixed',
  zIndex: 50,
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  backgroundColor: 'var(--background)',
  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  transitionProperty:
    'color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, translate, scale, rotate, filter, backdrop-filter, display, content-visibility, overlay, pointer-events',
  transitionTimingFunction: easeInOut,
  transitionDuration: '150ms',
  '&[data-state="open"]': {
    transitionDuration: '500ms',
    animation: `enter 500ms ${easeInOut}`,
  },
  '&[data-state="closed"]': {
    transitionDuration: '300ms',
    animation: `exit 300ms ${easeInOut}`,
    animationFillMode: 'forwards',
  },
})

const sides: Record<SheetSide, CSSMixinDescriptor> = {
  right: css({
    top: 0,
    bottom: 0,
    right: 0,
    height: '100%',
    width: '75%',
    borderLeftWidth: '1px',
    '--tw-enter-translate-x': '100%',
    '--tw-exit-translate-x': '100%',
    '@media (min-width: 40rem)': { maxWidth: '24rem' },
  }),
  left: css({
    top: 0,
    bottom: 0,
    left: 0,
    height: '100%',
    width: '75%',
    borderRightWidth: '1px',
    '--tw-enter-translate-x': '-100%',
    '--tw-exit-translate-x': '-100%',
    '@media (min-width: 40rem)': { maxWidth: '24rem' },
  }),
  top: css({
    left: 0,
    right: 0,
    top: 0,
    height: 'auto',
    borderBottomWidth: '1px',
    '--tw-enter-translate-y': '-100%',
    '--tw-exit-translate-y': '-100%',
  }),
  bottom: css({
    left: 0,
    right: 0,
    bottom: 0,
    height: 'auto',
    borderTopWidth: '1px',
    '--tw-enter-translate-y': '100%',
    '--tw-exit-translate-y': '100%',
  }),
}

const closeButtonStyles = css({
  position: 'absolute',
  top: '1rem',
  right: '1rem',
  borderRadius: '0.125rem',
  opacity: 0.7,
  transitionProperty: 'opacity',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '150ms',
  '&:hover': { opacity: 1 },
  '&:focus': {
    boxShadow: '0 0 0 2px var(--background), 0 0 0 4px var(--ring)',
    outlineStyle: 'none',
  },
  '&:disabled': { pointerEvents: 'none' },
})

const iconSize = css({ width: '1rem', height: '1rem' })

const srOnly = css({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  borderWidth: 0,
})

export interface SheetContentProps extends Props<'div'> {
  /** The edge of the screen the sheet slides in from. */
  side?: SheetSide
  /** Render the close (X) button in the top-right corner. */
  showCloseButton?: boolean
}

export function SheetContent(handle: Handle<SheetContentProps>) {
  let dialog = handle.context.get(Dialog)

  return () => {
    let { side = 'right', showCloseButton = true, mix, children, ...props } = handle.props
    return (
      <SheetPortal>
        <SheetOverlay />
        <div
          data-slot="sheet-content"
          data-state={dialog.open ? 'open' : 'closed'}
          {...props}
          mix={[
            contentStyles,
            sides[side],
            ref((node, signal) => {
              dialog.content = node
              signal.addEventListener('abort', () => {
                if (dialog.content === node) dialog.content = null
              })
            }),
            mix,
          ]}
        >
          {children}
          {showCloseButton && (
            <SheetClose mix={closeButtonStyles}>
              <XIcon class="size-4" mix={iconSize} />
              <span mix={srOnly}>Close</span>
            </SheetClose>
          )}
        </div>
      </SheetPortal>
    )
  }
}

const headerStyles = css({ display: 'flex', flexDirection: 'column', gap: '0.375rem', padding: '1rem' })

export function SheetHeader(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="sheet-header" {...props} mix={[headerStyles, mix]} />
  }
}

const footerStyles = css({
  marginTop: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  padding: '1rem',
})

export function SheetFooter(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="sheet-footer" {...props} mix={[footerStyles, mix]} />
  }
}

const titleStyles = css({ fontWeight: 600, color: 'var(--foreground)' })

export function SheetTitle(handle: Handle<Props<'h2'>>) {
  let dialog = handle.context.get(Dialog)

  return () => {
    let { mix, ...props } = handle.props
    return <h2 id={dialog.titleId} data-slot="sheet-title" {...props} mix={[titleStyles, mix]} />
  }
}

const descriptionStyles = css({
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--muted-foreground)',
})

export function SheetDescription(handle: Handle<Props<'p'>>) {
  let dialog = handle.context.get(Dialog)

  return () => {
    let { mix, ...props } = handle.props
    return (
      <p id={dialog.descriptionId} data-slot="sheet-description" {...props} mix={[descriptionStyles, mix]} />
    )
  }
}
