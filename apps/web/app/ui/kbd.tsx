import { css, type Handle, type Props } from 'remix/component'

const kbdStyles = css({
  pointerEvents: 'none',
  display: 'inline-flex',
  height: '1.25rem',
  width: 'fit-content',
  minWidth: '1.25rem',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.25rem',
  borderRadius: 'calc(var(--radius) - 4px)',
  backgroundColor: 'var(--muted)',
  paddingInline: '0.25rem',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.75rem',
  lineHeight: 'calc(1 / 0.75)',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
  userSelect: 'none',
  '& svg:not([class*="size-"])': { width: '0.75rem', height: '0.75rem' },
  '[data-slot="tooltip-content"] &': {
    backgroundColor: 'color-mix(in oklab, var(--background) 20%, transparent)',
    color: 'var(--background)',
  },
  '.dark [data-slot="tooltip-content"] &': {
    backgroundColor: 'color-mix(in oklab, var(--background) 10%, transparent)',
  },
})

const kbdGroupStyles = css({ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' })

export function Kbd(handle: Handle<Props<'kbd'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <kbd data-slot="kbd" {...props} mix={[kbdStyles, mix]} />
  }
}

export function KbdGroup(handle: Handle<Props<'kbd'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <kbd data-slot="kbd-group" {...props} mix={[kbdGroupStyles, mix]} />
  }
}
