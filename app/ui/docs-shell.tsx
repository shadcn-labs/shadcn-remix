import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

import { routes } from '../routes.ts'
import { componentCategories, componentDocs } from './component-catalog.ts'

export interface DocsShellProps {
  activeSlug?: string
  children?: RemixNode
}

const shellStyles = css({
  minHeight: '100dvh',
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
})

const headerStyles = css({
  position: 'sticky',
  top: 0,
  zIndex: 40,
  display: 'flex',
  alignItems: 'center',
  height: '64px',
  padding: '0 32px',
  borderBottom: '1px solid color-mix(in srgb, var(--border) 76%, transparent)',
  backgroundColor: 'color-mix(in srgb, var(--background) 88%, transparent)',
  backdropFilter: 'blur(16px)',
  '@media (max-width: 720px)': { padding: '0 18px' },
})

const logoStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '10px',
  color: 'var(--foreground)',
  textDecoration: 'none',
  fontSize: '15px',
  fontWeight: 700,
  letterSpacing: '-0.02em',
  whiteSpace: 'nowrap',
})

const markStyles = css({
  display: 'inline-grid',
  placeItems: 'center',
  width: '28px',
  height: '28px',
  borderRadius: '8px',
  background: 'linear-gradient(145deg, var(--foreground), color-mix(in srgb, var(--foreground) 72%, var(--brand)))',
  color: 'var(--background)',
  fontFamily: 'ui-monospace, monospace',
  fontSize: '13px',
  boxShadow: '0 5px 14px rgba(0, 0, 0, 0.16)',
})

const topNavStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  marginLeft: '28px',
  '& a': {
    padding: '8px 10px',
    borderRadius: '7px',
    color: 'var(--muted-foreground)',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: 500,
  },
  '& a:hover, & a[aria-current="page"]': {
    color: 'var(--foreground)',
    backgroundColor: 'var(--accent)',
  },
  '@media (max-width: 580px)': { marginLeft: 'auto', '& a:first-child': { display: 'none' } },
})

const githubStyles = css({
  marginLeft: 'auto',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  color: 'var(--muted-foreground)',
  textDecoration: 'none',
  fontSize: '13px',
  '&:hover': { color: 'var(--foreground)' },
  '@media (max-width: 720px)': { display: 'none' },
})

const bodyStyles = css({
  display: 'grid',
  gridTemplateColumns: '260px minmax(0, 1fr)',
  width: '100%',
  maxWidth: '1440px',
  margin: '0 auto',
  '@media (max-width: 900px)': { gridTemplateColumns: '1fr' },
})

const sidebarStyles = css({
  position: 'sticky',
  top: '64px',
  height: 'calc(100dvh - 64px)',
  padding: '30px 24px 48px 32px',
  overflowY: 'auto',
  borderRight: '1px solid var(--border)',
  '@media (max-width: 900px)': { display: 'none' },
})

const sideSectionStyles = css({
  marginBottom: '24px',
  '& h2': {
    margin: '0 0 8px',
    color: 'var(--foreground)',
    fontSize: '12px',
    fontWeight: 650,
    letterSpacing: '0.02em',
  },
  '& a': {
    display: 'block',
    margin: '1px 0',
    padding: '6px 9px',
    borderRadius: '6px',
    color: 'var(--muted-foreground)',
    textDecoration: 'none',
    fontSize: '13px',
    lineHeight: 1.35,
  },
  '& a:hover': { color: 'var(--foreground)', backgroundColor: 'var(--accent)' },
  '& a[aria-current="page"]': {
    color: 'var(--foreground)',
    backgroundColor: 'var(--accent)',
    fontWeight: 550,
  },
})

const contentStyles = css({
  minWidth: 0,
  width: '100%',
  maxWidth: '1040px',
  padding: '64px clamp(24px, 6vw, 88px) 96px',
  '@media (max-width: 900px)': { maxWidth: '860px', margin: '0 auto', paddingTop: '44px' },
})

export function DocsShell(handle: Handle<DocsShellProps>) {
  return () => {
    let { activeSlug, children } = handle.props
    return (
      <div mix={shellStyles}>
        <header mix={headerStyles}>
          <a href={routes.home.href()} mix={logoStyles}>
            <span aria-hidden="true" mix={markStyles}>s/</span>
            <span>shadcn/remix</span>
          </a>
          <nav aria-label="Primary navigation" mix={topNavStyles}>
            <a href={routes.docs.index.href()} aria-current={!activeSlug ? 'page' : undefined}>Docs</a>
            <a href={routes.docs.components.index.href()} aria-current={activeSlug ? 'page' : undefined}>Components</a>
          </nav>
          <a href="https://github.com/remix-run/remix/tree/main/packages/ui" mix={githubStyles}>
            Remix UI source ↗
          </a>
        </header>

        <div mix={bodyStyles}>
          <aside mix={sidebarStyles}>
            <nav aria-label="Documentation navigation">
              <section mix={sideSectionStyles}>
                <h2>Getting started</h2>
                <a href={routes.docs.index.href()} aria-current={!activeSlug ? 'page' : undefined}>Introduction</a>
                <a href={routes.docs.components.index.href()}>Components</a>
              </section>
              {componentCategories.map((category) => (
                <section key={category} mix={sideSectionStyles}>
                  <h2>{category}</h2>
                  {componentDocs
                    .filter((component) => component.category === category)
                    .map((component) => (
                      <a
                        key={component.slug}
                        href={routes.docs.components.show.href({ slug: component.slug })}
                        aria-current={activeSlug === component.slug ? 'page' : undefined}
                      >
                        {component.title}
                      </a>
                    ))}
                </section>
              ))}
            </nav>
          </aside>
          <main mix={contentStyles}>{children}</main>
        </div>
      </div>
    )
  }
}

export const docsPageStyles = {
  eyebrow: css({
    margin: '0 0 14px',
    color: 'var(--brand)',
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  }),
  title: css({
    margin: 0,
    maxWidth: '760px',
    fontSize: 'clamp(36px, 6vw, 62px)',
    lineHeight: 1.02,
    letterSpacing: '-0.055em',
    fontWeight: 760,
  }),
  description: css({
    margin: '22px 0 0',
    maxWidth: '680px',
    color: 'var(--muted-foreground)',
    fontSize: '18px',
    lineHeight: 1.7,
  }),
  section: css({
    marginTop: '64px',
    '& h2': { margin: '0 0 14px', fontSize: '24px', letterSpacing: '-0.025em' },
    '& p': { color: 'var(--muted-foreground)', lineHeight: 1.75 },
  }),
  code: css({
    display: 'block',
    marginTop: '20px',
    padding: '20px',
    overflowX: 'auto',
    borderRadius: '12px',
    backgroundColor: 'var(--code)',
    color: 'var(--code-foreground)',
    fontFamily: "'SFMono-Regular', Consolas, 'Liberation Mono', monospace",
    fontSize: '13px',
    lineHeight: 1.7,
    whiteSpace: 'pre',
  }),
}
