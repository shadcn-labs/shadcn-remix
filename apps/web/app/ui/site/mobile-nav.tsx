import { clientEntry, css, on, type Handle } from 'remix/component'

import { buttonVariants } from '../button.tsx'
import { Popover, PopoverContent, PopoverTrigger } from '../popover.tsx'
import type { NavLink, SiteNav } from './constants.ts'
import { sheetPopoverStyles } from './labs-nav.tsx'
import { noScrollbar, srOnly } from './styles.ts'

/** The ghost button overrides: `extend-touch-target h-8 touch-manipulation justify-start gap-2.5 !p-0 mr-2 lg:hidden`. */
const triggerStyles = css({
  display: 'flex',
  height: '2rem',
  alignItems: 'center',
  justifyContent: 'flex-start',
  gap: '0.625rem',
  marginRight: '0.5rem',
  padding: '0 !important',
  touchAction: 'manipulation',
  '&:hover, &:focus-visible, &:active, .dark &:hover': { backgroundColor: 'transparent' },
  '&:focus-visible': { '--tw-ring-shadow': '0 0 #0000' },
  '@media (pointer: coarse)': {
    position: 'relative',
    '&::after': { content: '""', position: 'absolute', inset: '-0.5rem' },
  },
  '@media (min-width: 64rem)': { display: 'none' },
})

const iconStyles = css({
  position: 'relative',
  display: 'flex',
  height: '2rem',
  width: '1rem',
  alignItems: 'center',
  justifyContent: 'center',
})

const barsStyles = css({ position: 'relative', width: '1rem', height: '1rem' })

const barStyles = css({
  position: 'absolute',
  left: 0,
  display: 'block',
  height: '0.125rem',
  width: '1rem',
  backgroundColor: 'var(--foreground)',
  transitionProperty: 'all',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '100ms',
})

const groupsStyles = css({ display: 'flex', flexDirection: 'column', gap: '3rem', overflow: 'auto', padding: '1.5rem' })
const groupStyles = css({ display: 'flex', flexDirection: 'column', gap: '1rem' })
const titleStyles = css({
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
})
const linksStyles = css({ display: 'flex', flexDirection: 'column', gap: '0.75rem' })
const linkStyles = css({ fontSize: '1.5rem', lineHeight: 'calc(2 / 1.5)', fontWeight: 500 })

/** The small-screen menu: Menu, Sections, and Components in a popover filling the viewport under the header. */
export const MobileNav = clientEntry(import.meta.url, function MobileNav(handle: Handle<{ nav: SiteNav }>) {
  let open = false
  let setOpen = (next: boolean) => {
    open = next
    void handle.update()
  }

  let Group = (title: string, links: NavLink[]) => (
    <div mix={groupStyles}>
      <div mix={titleStyles}>{title}</div>
      <div mix={linksStyles}>
        {links.map((link) => (
          <a href={link.href} data-sound="click" mix={[linkStyles, on('click', () => setOpen(false))]}>
            {link.title}
          </a>
        ))}
      </div>
    </div>
  )

  return () => {
    let { nav } = handle.props
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          data-sound={open ? 'dropdownClose' : 'dropdownOpen'}
          mix={[buttonVariants({ variant: 'ghost' }), triggerStyles]}
        >
          <span mix={iconStyles}>
            <span mix={barsStyles}>
              <span mix={barStyles} style={open ? { top: '0.4rem', rotate: '-45deg' } : { top: '0.25rem' }} />
              <span mix={barStyles} style={open ? { top: '0.4rem', rotate: '45deg' } : { top: '0.625rem' }} />
            </span>
            <span mix={srOnly}>Toggle Menu</span>
          </span>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          side="bottom"
          alignOffset={-16}
          sideOffset={14}
          aria-label="Menu"
          mix={[sheetPopoverStyles, noScrollbar]}
        >
          <div mix={groupsStyles}>
            {Group('Menu', [{ title: 'Home', href: '/' }, ...nav.main])}
            {Group('Sections', nav.sections)}
            {Group('Components', nav.components)}
          </div>
        </PopoverContent>
      </Popover>
    )
  }
})
