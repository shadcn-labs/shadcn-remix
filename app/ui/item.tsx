import { css, type CSSMixinDescriptor, type Handle, type MixValue, type Props } from 'remix/component'

import { Separator, type SeparatorProps } from './separator.tsx'

export type ItemVariant = 'default' | 'outline' | 'muted'
export type ItemSize = 'default' | 'sm'
export type ItemMediaVariant = 'default' | 'icon' | 'image'

export interface ItemVariantOptions {
  variant?: ItemVariant
  size?: ItemSize
}

/**
 * Renders a `<div>`, or an `<a>` when `href` is given (shadcn's `<Item asChild><a/></Item>`).
 * For any other element, apply `itemVariants()` to it.
 */
export interface ItemProps extends Omit<Props<'div'>, 'href' | 'mix'>, ItemVariantOptions {
  mix?: MixValue<HTMLElement>
  href?: string
  target?: string
  rel?: string
}

export interface ItemMediaProps extends Props<'div'> {
  variant?: ItemMediaVariant
}

const groupStyles = css({ display: 'flex', flexDirection: 'column' })

const separatorStyles = css({ marginBlock: 0 })

const itemBase = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  borderRadius: 'calc(var(--radius) - 2px)',
  borderWidth: '1px',
  borderColor: 'transparent',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  transitionProperty:
    'color, background-color, border-color, outline-color, text-decoration-color, fill, stroke',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '100ms',
  outlineStyle: 'none',
  boxShadow: 'var(--tw-ring-shadow), var(--tw-shadow)',
  '&:focus-visible': {
    borderColor: 'var(--ring)',
    '--tw-ring-shadow':
      '0 0 0 3px var(--tw-ring-color, color-mix(in oklab, var(--ring) 50%, transparent))',
  },
})

// `[a]:hover:bg-accent/50` is listed after the variant backgrounds so it wins on links.
const itemVariantStyles: Record<ItemVariant, CSSMixinDescriptor> = {
  default: css({
    backgroundColor: 'transparent',
    '&:is(a):hover': { backgroundColor: 'color-mix(in oklab, var(--accent) 50%, transparent)' },
  }),
  outline: css({
    borderColor: 'var(--border)',
    '&:focus-visible': { borderColor: 'var(--ring)' },
    '&:is(a):hover': { backgroundColor: 'color-mix(in oklab, var(--accent) 50%, transparent)' },
  }),
  muted: css({
    backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)',
    '&:is(a):hover': { backgroundColor: 'color-mix(in oklab, var(--accent) 50%, transparent)' },
  }),
}

const itemSizes: Record<ItemSize, CSSMixinDescriptor> = {
  default: css({ gap: '1rem', padding: '1rem' }),
  sm: css({ gap: '0.625rem', paddingInline: '1rem', paddingBlock: '0.75rem' }),
}

const mediaBase = css({
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  '[data-slot="item"]:has([data-slot="item-description"]) &': {
    translate: '0 0.125rem',
    alignSelf: 'flex-start',
  },
  '& svg': { pointerEvents: 'none' },
})

const mediaVariants: Record<ItemMediaVariant, CSSMixinDescriptor> = {
  default: css({ backgroundColor: 'transparent' }),
  icon: css({
    width: '2rem',
    height: '2rem',
    borderRadius: 'calc(var(--radius) - 4px)',
    borderWidth: '1px',
    backgroundColor: 'var(--muted)',
    '& svg:not([class*="size-"])': { width: '1rem', height: '1rem' },
  }),
  image: css({
    width: '2.5rem',
    height: '2.5rem',
    overflow: 'hidden',
    borderRadius: 'calc(var(--radius) - 4px)',
    '& img': { width: '100%', height: '100%', objectFit: 'cover' },
  }),
}

const contentStyles = css({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  gap: '0.25rem',
  '& + [data-slot="item-content"]': { flex: 'none' },
})

const titleStyles = css({
  display: 'flex',
  width: 'fit-content',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  lineHeight: 1.375,
  fontWeight: 500,
})

const descriptionStyles = css({
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: '2',
  fontSize: '0.875rem',
  lineHeight: 1.5,
  fontWeight: 400,
  textWrap: 'balance',
  color: 'var(--muted-foreground)',
  '& > a': { textDecorationLine: 'underline', textUnderlineOffset: '4px' },
  '& > a:hover': { color: 'var(--primary)' },
})

const actionsStyles = css({ display: 'flex', alignItems: 'center', gap: '0.5rem' })

const headerFooterStyles = css({
  display: 'flex',
  flexBasis: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem',
})

export function ItemGroup(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div role="list" data-slot="item-group" {...props} mix={[groupStyles, mix]} />
  }
}

export function ItemSeparator(handle: Handle<SeparatorProps>) {
  return () => {
    let { mix, ...props } = handle.props
    return (
      <Separator
        data-slot="item-separator"
        orientation="horizontal"
        {...props}
        mix={[separatorStyles, mix]}
      />
    )
  }
}

/**
 * The `itemVariants()` of shadcn/ui. Returns a mix that styles any element as an item (shadcn's
 * `asChild`). Also set `data-slot="item"` on that element so `ItemMedia` aligns to descriptions.
 */
export function itemVariants({ variant = 'default', size = 'default' }: ItemVariantOptions = {}) {
  return [itemBase, itemVariantStyles[variant], itemSizes[size]]
}

export function Item(handle: Handle<ItemProps>) {
  return () => {
    let { variant = 'default', size = 'default', href, target, rel, mix, ...props } = handle.props
    let styles = [itemVariants({ variant, size }), mix]
    if (href !== undefined) {
      return (
        <a
          data-slot="item"
          data-variant={variant}
          data-size={size}
          href={href}
          target={target}
          rel={rel}
          {...(props as Omit<Props<'a'>, 'role'>)}
          mix={styles}
        />
      )
    }
    return <div data-slot="item" data-variant={variant} data-size={size} {...props} mix={styles} />
  }
}

/** The `itemMediaVariants()` of shadcn/ui, as a mix. */
export function itemMediaVariants({ variant = 'default' }: { variant?: ItemMediaVariant } = {}) {
  return [mediaBase, mediaVariants[variant]]
}

export function ItemMedia(handle: Handle<ItemMediaProps>) {
  return () => {
    let { variant = 'default', mix, ...props } = handle.props
    return (
      <div
        data-slot="item-media"
        data-variant={variant}
        {...props}
        mix={[itemMediaVariants({ variant }), mix]}
      />
    )
  }
}

export function ItemContent(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="item-content" {...props} mix={[contentStyles, mix]} />
  }
}

export function ItemTitle(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="item-title" {...props} mix={[titleStyles, mix]} />
  }
}

export function ItemDescription(handle: Handle<Props<'p'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <p data-slot="item-description" {...props} mix={[descriptionStyles, mix]} />
  }
}

export function ItemActions(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="item-actions" {...props} mix={[actionsStyles, mix]} />
  }
}

export function ItemHeader(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="item-header" {...props} mix={[headerFooterStyles, mix]} />
  }
}

export function ItemFooter(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="item-footer" {...props} mix={[headerFooterStyles, mix]} />
  }
}
