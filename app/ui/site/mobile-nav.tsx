import { clientEntry, css, on, type Handle } from 'remix/component'

import type { NavLink, SiteNav } from './constants.ts'
import { noScrollbar, srOnly } from './styles.ts'

const triggerStyles = css({
  display: 'flex',
  height: '2rem',
  alignItems: 'center',
  justifyContent: 'flex-start',
  marginRight: '0.5rem',
  touchAction: 'manipulation',
  '@media (min-width: 64rem)': { display: 'none' },
})

const barsStyles = css({ position: 'relative', width: '1rem', height: '1rem' })

const barStyles = css({
  position: 'absolute',
  left: 0,
  display: 'block',
  height: '0.125rem',
  width: '1rem',
  backgroundColor: 'var(--foreground)',
  transition: 'all 100ms',
})

const panelStyles = css({
  position: 'fixed',
  insetInline: 0,
  top: 'var(--header-height)',
  bottom: 0,
  zIndex: 40,
  overflowY: 'auto',
  backgroundColor: 'color-mix(in oklab, var(--background) 90%, transparent)',
  backdropFilter: 'blur(8px)',
  animation: 'enter 100ms',
  '--tw-enter-opacity': '0',
})

const groupsStyles = css({ display: 'flex', flexDirection: 'column', gap: '3rem', padding: '1.5rem' })
const groupStyles = css({ display: 'flex', flexDirection: 'column', gap: '1rem' })
const titleStyles = css({
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
})
const linksStyles = css({ display: 'flex', flexDirection: 'column', gap: '0.75rem' })
const linkStyles = css({ fontSize: '1.5rem', lineHeight: 'calc(2 / 1.5)', fontWeight: 500 })

/** pdfcn's small-screen menu: Menu, Sections, and Components, full screen under the header. */
export const MobileNav = clientEntry(import.meta.url, function MobileNav(handle: Handle<{ nav: SiteNav }>) {
  let open = false
  let setOpen = (next: boolean) => {
    open = next
    document.documentElement.style.overflow = open ? 'hidden' : ''
    void handle.update()
  }

  let Group = (title: string, links: NavLink[]) => (
    <div mix={groupStyles}>
      <div mix={titleStyles}>{title}</div>
      <div mix={linksStyles}>
        {links.map((link) => (
          <a href={link.href} mix={[linkStyles, on('click', () => setOpen(false))]}>
            {link.title}
          </a>
        ))}
      </div>
    </div>
  )

  return () => {
    let { nav } = handle.props
    return (
      <>
        <button
          type="button"
          aria-expanded={open ? 'true' : 'false'}
          mix={[triggerStyles, on('click', () => setOpen(!open))]}
        >
          <span style={{ position: 'relative', display: 'flex', height: '2rem', width: '1rem', alignItems: 'center' }}>
            <span mix={barsStyles}>
              <span mix={barStyles} style={open ? { top: '0.4rem', rotate: '-45deg' } : { top: '0.25rem' }} />
              <span mix={barStyles} style={open ? { top: '0.4rem', rotate: '45deg' } : { top: '0.625rem' }} />
            </span>
            <span mix={srOnly}>Toggle Menu</span>
          </span>
        </button>
        {open ? (
          <div mix={[panelStyles, noScrollbar]}>
            <div mix={groupsStyles}>
              {Group('Menu', [{ title: 'Home', href: '/' }, ...nav.main])}
              {Group('Sections', nav.sections)}
              {Group('Components', nav.components)}
            </div>
          </div>
        ) : null}
      </>
    )
  }
})
