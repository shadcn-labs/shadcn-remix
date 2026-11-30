import { css, type CSSMixinDescriptor, type Handle, type Props } from 'remix/component'

export type AlertVariant = 'default' | 'destructive'

export interface AlertVariantOptions {
  variant?: AlertVariant
}

export interface AlertProps extends Props<'div'>, AlertVariantOptions {}

const base = css({
  position: 'relative',
  display: 'grid',
  width: '100%',
  gridTemplateColumns: '0 1fr',
  alignItems: 'start',
  rowGap: '0.125rem',
  borderRadius: 'var(--radius)',
  borderWidth: '1px',
  paddingInline: '1rem',
  paddingBlock: '0.75rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  '&:has(>svg)': { gridTemplateColumns: '1rem 1fr', columnGap: '0.75rem' },
  '& > svg': { width: '1rem', height: '1rem', translate: '0 0.125rem', color: 'currentColor' },
})

const variants: Record<AlertVariant, CSSMixinDescriptor> = {
  default: css({ backgroundColor: 'var(--card)', color: 'var(--card-foreground)' }),
  destructive: css({
    backgroundColor: 'var(--card)',
    color: 'var(--destructive)',
    '& > svg': { color: 'currentColor' },
  }),
}

const alertTitleStyles = css({
  gridColumnStart: '2',
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: '1',
  minHeight: '1rem',
  fontWeight: 500,
  letterSpacing: '-0.025em',
})

const alertDescriptionStyles = css({
  gridColumnStart: '2',
  display: 'grid',
  justifyItems: 'start',
  gap: '0.25rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--muted-foreground)',
  '& p': { lineHeight: 1.625 },
  // shadcn: `*:data-[slot=alert-description]:text-destructive/90` on the destructive alert. Kept in
  // this descriptor so it wins over the muted color regardless of cascade-layer order.
  '[data-slot="alert"][data-variant="destructive"] > &': {
    color: 'color-mix(in oklab, var(--destructive) 90%, transparent)',
  },
})

export function Alert(handle: Handle<AlertProps>) {
  return () => {
    let { variant = 'default', mix, ...props } = handle.props
    return (
      <div
        data-slot="alert"
        data-variant={variant}
        role="alert"
        {...props}
        mix={[base, variants[variant], mix]}
      />
    )
  }
}

export function AlertTitle(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="alert-title" {...props} mix={[alertTitleStyles, mix]} />
  }
}

export function AlertDescription(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="alert-description" {...props} mix={[alertDescriptionStyles, mix]} />
  }
}
