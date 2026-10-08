import { css, type CSSMixinDescriptor, type Handle, type Props } from 'remix/component'

export type EmptyMediaVariant = 'default' | 'icon'

export interface EmptyMediaProps extends Props<'div'> {
  variant?: EmptyMediaVariant
}

const emptyStyles = css({
  display: 'flex',
  minWidth: 0,
  flex: '1 1 0%',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '1.5rem',
  borderRadius: 'var(--radius)',
  borderStyle: 'dashed',
  padding: '1.5rem',
  textAlign: 'center',
  textWrap: 'balance',
  '@media (min-width: 48rem)': { padding: '3rem' },
})

const headerStyles = css({
  display: 'flex',
  maxWidth: '24rem',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '0.5rem',
  textAlign: 'center',
})

const mediaBase = css({
  marginBottom: '0.5rem',
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  '& svg': { pointerEvents: 'none', flexShrink: 0 },
})

const mediaVariants: Record<EmptyMediaVariant, CSSMixinDescriptor> = {
  default: css({ backgroundColor: 'transparent' }),
  icon: css({
    display: 'flex',
    width: '2.5rem',
    height: '2.5rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--radius)',
    backgroundColor: 'var(--muted)',
    color: 'var(--foreground)',
    '& svg:not([class*="size-"])': { width: '1.5rem', height: '1.5rem' },
  }),
}

const titleStyles = css({
  fontSize: '1.125rem',
  lineHeight: 'calc(1.75 / 1.125)',
  fontWeight: 500,
  letterSpacing: '-0.025em',
})

const descriptionStyles = css({
  fontSize: '0.875rem',
  lineHeight: 1.625,
  color: 'var(--muted-foreground)',
  '& > a': { textDecorationLine: 'underline', textUnderlineOffset: '4px' },
  '& > a:hover': { color: 'var(--primary)' },
})

const contentStyles = css({
  display: 'flex',
  width: '100%',
  maxWidth: '24rem',
  minWidth: 0,
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  textWrap: 'balance',
})

export function Empty(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="empty" {...props} mix={[emptyStyles, mix]} />
  }
}

export function EmptyHeader(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="empty-header" {...props} mix={[headerStyles, mix]} />
  }
}

/** The `emptyMediaVariants()` of shadcn/ui, as a mix. */
export function emptyMediaVariants({ variant = 'default' }: { variant?: EmptyMediaVariant } = {}) {
  return [mediaBase, mediaVariants[variant]]
}

export function EmptyMedia(handle: Handle<EmptyMediaProps>) {
  return () => {
    let { variant = 'default', mix, ...props } = handle.props
    return (
      <div
        data-slot="empty-icon"
        data-variant={variant}
        {...props}
        mix={[emptyMediaVariants({ variant }), mix]}
      />
    )
  }
}

export function EmptyTitle(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="empty-title" {...props} mix={[titleStyles, mix]} />
  }
}

export function EmptyDescription(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="empty-description" {...props} mix={[descriptionStyles, mix]} />
  }
}

export function EmptyContent(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="empty-content" {...props} mix={[contentStyles, mix]} />
  }
}
