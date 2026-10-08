import { css, type Handle, type Props } from 'remix/component'

import { ChevronRightIcon, MoreHorizontalIcon } from './icons.tsx'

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

const listStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0.375rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  overflowWrap: 'break-word',
  color: 'var(--muted-foreground)',
  '@media (min-width: 40rem)': { gap: '0.625rem' },
})

const itemStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.375rem',
})

const linkStyles = css({
  transitionProperty: 'color, background-color, border-color, outline-color, text-decoration-color, fill, stroke',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '150ms',
  '&:hover': { color: 'var(--foreground)' },
})

const pageStyles = css({
  fontWeight: 400,
  color: 'var(--foreground)',
})

const separatorStyles = css({
  '& > svg': { width: '0.875rem', height: '0.875rem' },
})

const ellipsisStyles = css({
  display: 'flex',
  width: '2.25rem',
  height: '2.25rem',
  alignItems: 'center',
  justifyContent: 'center',
})

const ellipsisIconStyles = css({ width: '1rem', height: '1rem' })

export function Breadcrumb(handle: Handle<Props<'nav'>>) {
  return () => <nav aria-label="breadcrumb" data-slot="breadcrumb" {...handle.props} />
}

export function BreadcrumbList(handle: Handle<Props<'ol'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <ol data-slot="breadcrumb-list" {...props} mix={[listStyles, mix]} />
  }
}

export function BreadcrumbItem(handle: Handle<Props<'li'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <li data-slot="breadcrumb-item" {...props} mix={[itemStyles, mix]} />
  }
}

/**
 * A breadcrumb `<a>`. Remix has no `asChild`: links are plain anchors, so pass `href` (and any
 * other anchor attribute or mixin, e.g. `link(...)`) directly.
 */
export function BreadcrumbLink(handle: Handle<Props<'a'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <a data-slot="breadcrumb-link" {...props} mix={[linkStyles, mix]} />
  }
}

export function BreadcrumbPage(handle: Handle<Props<'span'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return (
      <span
        data-slot="breadcrumb-page"
        role="link"
        aria-disabled="true"
        aria-current="page"
        {...props}
        mix={[pageStyles, mix]}
      />
    )
  }
}

export function BreadcrumbSeparator(handle: Handle<Props<'li'>>) {
  return () => {
    let { children, mix, ...props } = handle.props
    return (
      <li
        data-slot="breadcrumb-separator"
        role="presentation"
        aria-hidden="true"
        {...props}
        mix={[separatorStyles, mix]}
      >
        {children ?? <ChevronRightIcon />}
      </li>
    )
  }
}

export function BreadcrumbEllipsis(handle: Handle<Props<'span'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return (
      <span
        data-slot="breadcrumb-ellipsis"
        role="presentation"
        aria-hidden="true"
        {...props}
        mix={[ellipsisStyles, mix]}
      >
        <MoreHorizontalIcon mix={ellipsisIconStyles} />
        <span mix={srOnly}>More</span>
      </span>
    )
  }
}
