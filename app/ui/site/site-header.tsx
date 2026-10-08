import { clientEntry, css, type Handle } from 'remix/component'

import { buttonVariants } from '../button.tsx'
import { HeartHandshakeIcon } from '../icons.tsx'
import { Tooltip, TooltipContent, TooltipTrigger } from '../tooltip.tsx'
import { GithubIcon, LogoMark } from './brand-icons.tsx'
import { CommandMenu } from './command-menu.tsx'
import { LINK, SITE, withUtm, type SiteNav } from './constants.ts'
import { LabsNav } from './labs-nav.tsx'
import { MobileNav } from './mobile-nav.tsx'
import { SiteSettings } from './site-settings.tsx'
import { containerWrapper, srOnly } from './styles.ts'

const headerStyles = css({
  position: 'sticky',
  top: 0,
  zIndex: 50,
  width: '100%',
  backgroundColor: 'var(--background)',
})

const innerStyles = css({
  position: 'relative',
  display: 'flex',
  height: 'var(--header-height)',
  alignItems: 'center',
})

const logoStyles = css({
  '&:hover, &:focus-visible': { backgroundColor: 'transparent !important' },
  '@media (min-width: 64rem)': { width: '2.25rem', height: '2.25rem' },
  '& svg': { width: '1.25rem', height: '1.25rem' },
})

const slashStyles = css({
  marginLeft: '0.25rem',
  color: 'color-mix(in oklab, var(--muted-foreground) 50%, transparent)',
})

const mainNavStyles = css({
  display: 'none',
  alignItems: 'center',
  gap: '0.125rem',
  '@media (min-width: 64rem)': { display: 'flex' },
})

const activeNavStyles = css({ color: 'var(--primary)' })

const rightStyles = css({
  marginLeft: 'auto',
  display: 'flex',
  alignItems: 'center',
  gap: '0.25rem',
  '@media (min-width: 48rem)': { flex: '1 1 0%', justifyContent: 'flex-end', gap: '0.5rem' },
})

const searchSlotStyles = css({
  display: 'none',
  width: '100%',
  flex: '1 1 0%',
  '@media (min-width: 48rem)': { display: 'flex', width: 'auto', flex: 'none' },
})

const sponsorStyles = css({
  '& svg': { color: 'oklch(0.656 0.241 354.308)' },
  '@media (max-width: 39.99rem)': { width: '2rem', paddingInline: 0 },
})

const sponsorLabelStyles = css({
  '@media (max-width: 39.99rem)': {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: 0,
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    borderWidth: 0,
  },
})

export interface SiteHeaderProps {
  pathname: string
  nav: SiteNav
  stars?: number
}

export function SiteHeader(handle: Handle<SiteHeaderProps>) {
  return () => {
    let { pathname, nav, stars } = handle.props
    return (
      <header mix={headerStyles}>
        <div mix={[containerWrapper, css({ paddingInline: '1.5rem' })]}>
          <div mix={innerStyles}>
            <MobileNav nav={nav} />
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <a
                href={LINK.SHADCN_LABS}
                target="_blank"
                rel="noopener noreferrer"
                mix={[buttonVariants({ variant: 'ghost', size: 'icon-sm' }), logoStyles]}
              >
                <LogoMark />
                <span mix={srOnly}>Shadcn Labs</span>
              </a>
              <span mix={slashStyles}>/</span>
              <LabsNav />
            </div>
            <nav mix={mainNavStyles}>
              {nav.main.map((item) => (
                <a
                  href={item.href}
                  mix={[
                    buttonVariants({ variant: 'ghost', size: 'sm' }),
                    pathname === item.href ? activeNavStyles : null,
                  ]}
                >
                  {item.title}
                </a>
              ))}
            </nav>
            <div mix={rightStyles}>
              <div mix={searchSlotStyles}>
                <CommandMenu nav={nav} />
              </div>
              <GithubStars stars={stars} />
              <a href={LINK.SPONSOR} target="_blank" rel="noopener noreferrer" mix={[buttonVariants({ variant: 'ghost', size: 'sm' }), sponsorStyles]}>
                <HeartHandshakeIcon />
                <span mix={sponsorLabelStyles}>Sponsor</span>
              </a>
              <SiteSettings />
            </div>
          </div>
        </div>
      </header>
    )
  }
}

const starsCountStyles = css({
  fontSize: '0.75rem',
  lineHeight: 'calc(1 / 0.75)',
  color: 'var(--muted-foreground)',
  fontVariantNumeric: 'tabular-nums',
})

export const GithubStars = clientEntry(import.meta.url, function GithubStars(handle: Handle<{ stars?: number }>) {
  return () => {
    let { stars } = handle.props
    let link = (
      <>
        <GithubIcon style={{ translate: '0 -1px' }} />
        {stars === undefined ? (
          <span mix={srOnly}>GitHub</span>
        ) : (
          <span mix={starsCountStyles}>
            {new Intl.NumberFormat('en-US', { notation: 'compact', compactDisplay: 'short' }).format(stars).toLowerCase()}
          </span>
        )}
      </>
    )
    if (stars === undefined) {
      return (
        <a href={withUtm(LINK.GITHUB)} target="_blank" rel="noopener" mix={buttonVariants({ variant: 'ghost', size: 'sm' })}>
          {link}
        </a>
      )
    }
    return (
      <Tooltip>
        <TooltipTrigger href={withUtm(LINK.GITHUB)} target="_blank" rel="noopener" mix={buttonVariants({ variant: 'ghost', size: 'sm' })}>
          {link}
        </TooltipTrigger>
        <TooltipContent>{new Intl.NumberFormat('en-US').format(stars)} stars</TooltipContent>
      </Tooltip>
    )
  }
})

const footerInnerStyles = css({
  display: 'flex',
  height: 'var(--footer-height)',
  alignItems: 'center',
  justifyContent: 'space-between',
})

const footerTextStyles = css({
  width: '100%',
  paddingInline: '0.25rem',
  textAlign: 'center',
  fontSize: '0.75rem',
  lineHeight: 2,
  color: 'var(--muted-foreground)',
  '@media (min-width: 40rem)': { fontSize: '0.875rem' },
  '& a': { fontWeight: 500, textDecorationLine: 'underline', textUnderlineOffset: '4px' },
})

export function SiteFooter() {
  return () => (
    <footer>
      <div mix={[containerWrapper, css({ paddingInline: '1rem', '@media (min-width: 80rem)': { paddingInline: '1.5rem' } })]}>
        <div mix={footerInnerStyles}>
          <div mix={footerTextStyles}>
            Built by{' '}
            <a href={withUtm(LINK.PORTFOLIO)} target="_blank" rel="noreferrer">
              {SITE.AUTHOR}
            </a>
            . The source code is available on{' '}
            <a href={withUtm(LINK.GITHUB)} target="_blank" rel="noreferrer">
              GitHub
            </a>
            .
          </div>
        </div>
      </div>
    </footer>
  )
}
