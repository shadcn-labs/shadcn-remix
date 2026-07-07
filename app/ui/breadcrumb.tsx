import { Breadcrumbs } from 'remix/ui/breadcrumbs'
import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface BreadcrumbProps {
  items: Array<{ label: string; href?: string; current?: boolean }>
  separator?: RemixNode
}

const navStyles = css({
  display: 'flex',
  alignItems: 'center',
})

const listStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  listStyle: 'none',
  margin: 0,
  padding: 0,
  flexWrap: 'wrap',
})

const itemStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
})

const linkStyles = css({
  fontSize: '14px',
  color: 'var(--muted-foreground)',
  textDecoration: 'none',
  transition: 'color 150ms ease',
  '&:hover': { color: 'var(--foreground)' },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px', borderRadius: '2px' },
})

const currentStyles = css({
  fontSize: '14px',
  color: 'var(--foreground)',
  fontWeight: 500,
})

const separatorStyles = css({
  color: 'var(--muted-foreground)',
  fontSize: '14px',
})

export function Breadcrumb(handle: Handle<BreadcrumbProps>) {
  return () => {
    let { items, separator } = handle.props

    return (
      <nav aria-label="Breadcrumb" mix={navStyles}>
        <Breadcrumbs
          items={items}
          separator={separator}
        />
      </nav>
    )
  }
}

export { Breadcrumbs }
export { navStyles as breadcrumbNavStyles }
export { listStyles as breadcrumbListStyles }
export { itemStyles as breadcrumbItemStyles }
export { linkStyles as breadcrumbLinkStyles }
export { currentStyles as breadcrumbCurrentStyles }
export { separatorStyles as breadcrumbSeparatorStyles }
