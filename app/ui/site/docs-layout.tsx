import { css, type Handle, type RemixNode } from 'remix/component'

import { badgeVariants } from '../badge.tsx'
import { buttonVariants } from '../button.tsx'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, SquarePenIcon } from '../icons.tsx'
import { DiscordIcon, XIcon } from './brand-icons.tsx'
import { LINK, type NavLink, type SiteNav } from './constants.ts'
import { CopyPage } from './copy-page.tsx'
import { DocsKeyboardShortcuts, DocsNavLink } from './docs-nav.tsx'
import { DocsToc, type TocItem } from './docs-toc.tsx'
import { SiteFooter, SiteHeader } from './site-header.tsx'
import { containerWrapper, noScrollbar } from './styles.ts'

export interface DocsLayoutProps {
  pathname: string
  nav: SiteNav
  stars?: number
  title: string
  description?: string
  links?: NavLink[]
  toc: TocItem[]
  /** Page as Markdown, for "Copy Page". */
  markdown: string
  /** Absolute page URL (for "Open in …" prompts). */
  url: string
  /** Repository path of the page source, for "Edit this page". */
  sourcePath: string
  previous?: NavLink
  next?: NavLink
  children?: RemixNode
}

const shellStyles = css({
  position: 'relative',
  display: 'flex',
  minHeight: '100svh',
  flexDirection: 'column',
  backgroundColor: 'var(--background)',
})

const mainStyles = css({ display: 'flex', flex: '1 1 0%', flexDirection: 'column' })

const gridStyles = css({
  // shadcn's SidebarProvider sets `--sidebar-width: 16rem` inline, which wins over pdfcn's classes.
  '--sidebar-width': '16rem',
  '--top-spacing': '0px',
  display: 'flex',
  minHeight: 'min-content',
  flex: '1 1 0%',
  alignItems: 'flex-start',
  '@media (min-width: 64rem)': {
    display: 'grid',
    gridTemplateColumns: 'var(--sidebar-width) minmax(0, 1fr)',
    '--top-spacing': '1rem',
  },
})

// --- Sidebar ---------------------------------------------------------------------------------

const sidebarStyles = css({
  '--sidebar-menu-width': '12rem',
  position: 'sticky',
  top: 'calc(var(--header-height) + 0.6rem)',
  zIndex: 30,
  display: 'none',
  height: 'calc(100svh - 10rem)',
  width: 'var(--sidebar-width)',
  flexDirection: 'column',
  overscrollBehavior: 'none',
  color: 'var(--sidebar-foreground)',
  '@media (min-width: 64rem)': { display: 'flex' },
})

const sidebarTopFade = css({
  position: 'absolute',
  top: '2rem',
  zIndex: 10,
  height: '2rem',
  width: 'var(--sidebar-menu-width)',
  flexShrink: 0,
  background:
    'linear-gradient(to bottom, var(--background), color-mix(in oklab, var(--background) 80%, transparent), color-mix(in oklab, var(--background) 50%, transparent))',
  filter: 'blur(4px)',
})

const sidebarRule = css({
  position: 'absolute',
  top: '3rem',
  right: '0.5rem',
  bottom: 0,
  height: '100%',
  width: '1px',
  background: 'linear-gradient(to bottom, transparent, var(--border), transparent)',
})

const sidebarContent = css({
  marginInline: 'auto',
  display: 'flex',
  minHeight: 0,
  width: 'var(--sidebar-menu-width)',
  flex: '1 1 0%',
  flexDirection: 'column',
  overflowX: 'hidden',
  overflowY: 'auto',
  paddingInline: '0.5rem',
})

const sidebarBottomFade = css({
  position: 'sticky',
  bottom: '-0.25rem',
  zIndex: 10,
  height: '4rem',
  flexShrink: 0,
  background:
    'linear-gradient(to top, var(--background), color-mix(in oklab, var(--background) 80%, transparent), color-mix(in oklab, var(--background) 50%, transparent))',
  filter: 'blur(4px)',
})

const groupStyles = css({
  position: 'relative',
  display: 'flex',
  width: '100%',
  minWidth: 0,
  flexDirection: 'column',
  padding: '0.5rem',
  '&:first-of-type': { paddingTop: '1.5rem' },
})

const groupLabelStyles = css({
  display: 'flex',
  height: '2rem',
  flexShrink: 0,
  alignItems: 'center',
  borderRadius: 'calc(var(--radius) - 2px)',
  paddingInline: '0.5rem',
  fontSize: '0.75rem',
  lineHeight: 'calc(1 / 0.75)',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
})

const menuStyles = css({ display: 'flex', width: '100%', minWidth: 0, flexDirection: 'column', gap: '0.25rem' })

const menuLinkStyles = css({
  position: 'relative',
  display: 'flex',
  height: '30px',
  width: 'fit-content',
  alignItems: 'center',
  gap: '0.5rem',
  overflow: 'visible',
  borderRadius: 'calc(var(--radius) - 2px)',
  borderWidth: '1px',
  borderColor: 'transparent',
  padding: '0.5rem',
  textAlign: 'left',
  fontSize: '0.8rem',
  fontWeight: 500,
  outlineStyle: 'none',
  transitionProperty: 'width, height, padding',
  transitionDuration: '150ms',
  '&:hover': { backgroundColor: 'var(--sidebar-accent)', color: 'var(--sidebar-accent-foreground)' },
  '&::after': {
    content: '""',
    position: 'absolute',
    insetInline: 0,
    insetBlock: '-0.25rem',
    zIndex: 0,
    borderRadius: 'calc(var(--radius) - 2px)',
  },
  '&[data-active="true"]': {
    borderColor: 'var(--site-accent)',
    backgroundColor: 'var(--site-accent)',
    color: 'var(--sidebar-accent-foreground)',
  },
  '&:focus-visible': { boxShadow: '0 0 0 2px var(--sidebar-ring)' },
})

function SidebarGroup(handle: Handle<{ label: string; links: NavLink[]; isActive: (href: string) => boolean }>) {
  return () => (
    <div mix={groupStyles}>
      <div mix={groupLabelStyles}>{handle.props.label}</div>
      <ul mix={menuStyles}>
        {handle.props.links.map((link) => (
          <li style={{ position: 'relative' }}>
            <a href={link.href} data-active={String(handle.props.isActive(link.href))} mix={menuLinkStyles}>
              {link.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function DocsSidebar(handle: Handle<{ pathname: string; nav: SiteNav }>) {
  return () => {
    let { pathname, nav } = handle.props
    let [docsHome] = nav.sections
    return (
      <aside mix={sidebarStyles}>
        <div style={{ height: '2.25rem' }} />
        <div mix={sidebarTopFade} />
        <div mix={sidebarRule} />
        <div mix={[sidebarContent, noScrollbar]}>
          <SidebarGroup
            label="Sections"
            links={nav.sections}
            isActive={(href) => (href === docsHome?.href ? pathname === href : pathname.startsWith(href))}
          />
          <SidebarGroup label="Components" links={nav.components} isActive={(href) => pathname === href} />
          <div mix={sidebarBottomFade} />
        </div>
      </aside>
    )
  }
}

// --- Page ------------------------------------------------------------------------------------

const docsStyles = css({
  display: 'flex',
  alignItems: 'stretch',
  fontSize: '1.05rem',
  '@media (min-width: 40rem)': { fontSize: '15px' },
  '@media (min-width: 80rem)': { width: '100%' },
})

const columnStyles = css({
  marginInline: 'auto',
  display: 'flex',
  width: '100%',
  maxWidth: '42rem',
  minWidth: 0,
  flex: '1 1 0%',
  flexDirection: 'column',
  gap: '2rem',
  paddingInline: '1rem',
  paddingBlock: '1.5rem',
  color: 'oklch(0.269 0 0)',
  '.dark &': { color: 'oklch(0.87 0 0)' },
  '@media (min-width: 48rem)': { paddingInline: 0 },
  '@media (min-width: 64rem)': { paddingBlock: '2rem' },
})

const titleStyles = css({
  scrollMarginTop: '5rem',
  fontSize: '2.25rem',
  lineHeight: 'calc(2.5 / 2.25)',
  fontWeight: 600,
  letterSpacing: '-0.025em',
  '@media (min-width: 40rem)': { fontSize: '1.875rem', lineHeight: 'calc(2.25 / 1.875)' },
  '@media (min-width: 80rem)': { fontSize: '2.25rem', lineHeight: 'calc(2.5 / 2.25)' },
})

const descriptionStyles = css({
  fontSize: '1.05rem',
  textWrap: 'balance',
  color: 'var(--muted-foreground)',
  '@media (min-width: 40rem)': { fontSize: '1rem', lineHeight: 1.5 },
})

const bottomNavStyles = css({
  marginInline: 'auto',
  display: 'none',
  height: '4rem',
  width: '100%',
  maxWidth: '42rem',
  alignItems: 'center',
  gap: '0.5rem',
  paddingInline: '1rem',
  '@media (min-width: 40rem)': { display: 'flex' },
  '@media (min-width: 48rem)': { paddingInline: 0 },
})

const tocColumnStyles = css({
  position: 'sticky',
  top: 'calc(var(--header-height) + 1px)',
  zIndex: 30,
  marginLeft: 'auto',
  display: 'none',
  height: 'calc(100svh - var(--footer-height) + 2rem)',
  width: '18rem',
  flexShrink: 0,
  flexDirection: 'column',
  gap: '1rem',
  overflow: 'hidden',
  overscrollBehavior: 'none',
  paddingBottom: '2rem',
  '@media (min-width: 80rem)': { display: 'flex' },
})

const tocFooterLink = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.375rem',
  fontSize: '0.8rem',
  color: 'var(--muted-foreground)',
  transitionProperty: 'color',
  transitionDuration: '150ms',
  '&:hover': { color: 'var(--foreground)' },
  '& svg': { width: '0.75rem', height: '0.75rem' },
})

export function DocsLayout(handle: Handle<DocsLayoutProps>) {
  return () => {
    let { pathname, nav, stars, title, description, links, toc, markdown, url, sourcePath, previous, next, children } =
      handle.props
    return (
      <div mix={shellStyles}>
        <SiteHeader pathname={pathname} nav={nav} stars={stars} />
        <DocsKeyboardShortcuts previous={previous?.href} next={next?.href} />
        <main mix={mainStyles}>
          <div mix={[containerWrapper, css({ display: 'flex', flex: '1 1 0%', flexDirection: 'column' })]}>
            <div mix={gridStyles}>
              <DocsSidebar pathname={pathname} nav={nav} />
              <div style={{ height: '100%', width: '100%' }}>
                <div data-slot="docs" mix={docsStyles}>
                  <div style={{ display: 'flex', minWidth: 0, flex: '1 1 0%', flexDirection: 'column' }}>
                    <div style={{ height: 'var(--top-spacing)', flexShrink: 0 }} />
                    <div mix={columnStyles}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <h1 mix={titleStyles}>{title}</h1>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div mix={css({ display: 'none', '@media (min-width: 40rem)': { display: 'block' } })}>
                              <CopyPage markdown={markdown} url={url} />
                            </div>
                            <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem' }}>
                              {previous ? <DocsNavLink href={previous.href} direction="previous" /> : null}
                              {next ? <DocsNavLink href={next.href} direction="next" /> : null}
                            </div>
                          </div>
                        </div>
                        {description ? <p mix={descriptionStyles}>{description}</p> : null}
                        {links?.length ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingTop: '1rem' }}>
                            {links.map(({ href, title: linkTitle }) => (
                              <a
                                key={href}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                mix={badgeVariants({ variant: 'secondary' })}
                              >
                                {linkTitle} <ArrowUpRightIcon />
                              </a>
                            ))}
                          </div>
                        ) : null}
                      </div>
                      <div style={{ width: '100%', flex: '1 1 0%' }}>{children}</div>
                    </div>
                    <div mix={bottomNavStyles}>
                      {previous ? (
                        <a
                          href={previous.href}
                          data-sound="click"
                          mix={[
                            buttonVariants({ variant: 'secondary', size: 'sm' }),
                            css({ '--tw-shadow': '0 0 #0000' }),
                          ]}
                        >
                          <ArrowLeftIcon />
                          {previous.title}
                        </a>
                      ) : null}
                      {next ? (
                        <a
                          href={next.href}
                          data-sound="click"
                          mix={[
                            buttonVariants({ variant: 'secondary', size: 'sm' }),
                            css({ marginLeft: 'auto', '--tw-shadow': '0 0 #0000' }),
                          ]}
                        >
                          {next.title}
                          <ArrowRightIcon />
                        </a>
                      ) : null}
                    </div>
                  </div>
                  <div mix={tocColumnStyles}>
                    <div style={{ height: 'var(--top-spacing)', flexShrink: 0 }} />
                    {toc.length ? (
                      <div
                        mix={[noScrollbar, css({ overflowY: 'auto', marginInline: '2rem', borderBottomWidth: '1px' })]}
                      >
                        <DocsToc toc={toc} />
                      </div>
                    ) : null}
                    <div style={{ marginInline: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <a
                        href={`${LINK.GITHUB_EDIT}/apps/web/${sourcePath}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        mix={tocFooterLink}
                      >
                        <SquarePenIcon />
                        Edit this page
                      </a>
                      <a href={LINK.X_SHADCN_LABS} target="_blank" rel="noopener noreferrer" mix={tocFooterLink}>
                        <XIcon />
                        Follow @shadcnlabs
                      </a>
                      <a href={LINK.DISCORD} target="_blank" rel="noopener noreferrer" mix={tocFooterLink}>
                        <DiscordIcon />
                        Join community
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    )
  }
}
