import { css, type Handle } from 'remix/component'

import { buttonVariants } from '../ui/button.tsx'
import { Card, CardContent, CardHeader } from '../ui/card.tsx'
import { ExternalLinkIcon, HeartIcon, PlusIcon, StarIcon } from '../ui/icons.tsx'
import { LINK, SITE, type SiteNav, withUtm } from '../ui/site/constants.ts'
import { SiteFooter, SiteHeader } from '../ui/site/site-header.tsx'
import { container, containerWrapper } from '../ui/site/styles.ts'
import type { Stargazer } from './docs/navigation.ts'
import { Document } from './document.tsx'

interface Sponsor {
  name: string
  href: string
  logo?: string
}

interface Tier {
  name: string
  slots: number
  sponsors: Sponsor[]
  colors: { bg: string; border: string; slotBg: string; slotBorder: string; text: string }
}

/** Sponsor tiers, as on the other Shadcn Labs sites. Add sponsors to a tier's `sponsors`. */
const TIERS: Tier[] = [
  {
    name: 'Gold',
    slots: 3,
    sponsors: [],
    colors: {
      bg: 'linear-gradient(145deg, #d4a84b 0%, #f5d98a 30%, #c9952e 60%, #e8c55a 100%)',
      border: '#c9952e',
      slotBg: 'rgba(212, 168, 75, 0.08)',
      slotBorder: 'rgba(201, 149, 46, 0.25)',
      text: '#5c3d0e',
    },
  },
  {
    name: 'Silver',
    slots: 3,
    sponsors: [],
    colors: {
      bg: 'linear-gradient(145deg, #a8a8a8 0%, #d4d4d4 30%, #8a8a8a 60%, #c0c0c0 100%)',
      border: '#8a8a8a',
      slotBg: 'rgba(168, 168, 168, 0.06)',
      slotBorder: 'rgba(138, 138, 138, 0.2)',
      text: '#2a2a2a',
    },
  },
  {
    name: 'Bronze',
    slots: 3,
    sponsors: [],
    colors: {
      bg: 'linear-gradient(145deg, #b5745a 0%, #d4956e 30%, #8c5a3e 60%, #c98a68 100%)',
      border: '#8c5a3e',
      slotBg: 'rgba(181, 116, 90, 0.06)',
      slotBorder: 'rgba(140, 90, 62, 0.2)',
      text: '#3d1e0e',
    },
  },
]

const description = 'Support shadcn-remix — shadcn/ui for Remix 3. Sponsor tiers, stargazers, and how to contribute.'

const shell = css({
  position: 'relative',
  display: 'flex',
  minHeight: '100svh',
  flexDirection: 'column',
  backgroundColor: 'var(--background)',
})
const narrow = css({ maxWidth: '42rem', display: 'flex', flexDirection: 'column' })

const hero = css({
  alignItems: 'center',
  gap: '1rem',
  paddingBlock: '4rem',
  textAlign: 'center',
  '@media (min-width: 48rem)': { paddingBlock: '5rem' },
  '@media (min-width: 64rem)': { paddingBlock: '6rem' },
})

const title = css({
  backgroundImage:
    'linear-gradient(to bottom, var(--foreground), var(--foreground), color-mix(in oklab, var(--foreground) 65%, transparent))',
  backgroundClip: 'text',
  color: 'transparent',
  fontSize: '2.25rem',
  lineHeight: 'calc(2.5 / 2.25)',
  fontWeight: 700,
  letterSpacing: '-0.025em',
  '@media (min-width: 40rem)': { fontSize: '3rem', lineHeight: 1 },
  '@media (min-width: 48rem)': { fontSize: '3.75rem', lineHeight: 1 },
})

const lead = css({ fontSize: '1rem', lineHeight: 1.5, color: 'var(--muted-foreground)', textWrap: 'balance' })
const note = css({
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--muted-foreground)',
  textWrap: 'balance',
})
const smallIcon = css({ '& svg:last-child': { width: '0.875rem', height: '0.875rem', opacity: 0.6 } })

const tierStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  paddingBlock: '1.5rem',
  '&:first-of-type': { paddingTop: 0 },
})

const plaque = css({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'calc(var(--radius) - 2px)',
  paddingInline: '2rem',
  paddingBlock: '0.625rem',
  boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.35), inset 0 -1px 2px rgba(0,0,0,0.15), 0 1px 3px rgba(0,0,0,0.12)',
})

const rivet = css({
  position: 'absolute',
  top: '50%',
  width: '0.5rem',
  height: '0.5rem',
  translate: '0 -50%',
  borderRadius: '9999px',
  border: '1px solid rgba(0,0,0,0.15)',
  boxShadow:
    'inset 0 1px 2px rgba(0,0,0,0.3), inset 0 -1px 1px rgba(255,255,255,0.2), 0 1px 1px rgba(255,255,255,0.15)',
})

const plaqueTitle = css({
  fontSize: '0.75rem',
  lineHeight: 'calc(1 / 0.75)',
  fontWeight: 800,
  textTransform: 'uppercase',
  letterSpacing: '0.2em',
})

const slotGrid = css({
  display: 'grid',
  gap: '0.5rem',
  gridTemplateColumns: 'minmax(0, 1fr)',
  '@media (min-width: 40rem)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
  '@media (min-width: 64rem)': { gridTemplateColumns: 'repeat(var(--slots), minmax(0, 1fr))' },
})

const slot = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'calc(var(--radius) - 2px)',
  borderWidth: '1px',
  transitionProperty: 'all',
  transitionDuration: '150ms',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': { scale: '1.02' },
})
const filledSlot = css({ padding: '1.5rem' })
const emptySlot = css({
  padding: '2rem',
  borderStyle: 'dashed',
  '& svg': { width: '1.25rem', height: '1.25rem', opacity: 0.5 },
})
const sponsorLogo = css({
  height: '2rem',
  width: 'auto',
  opacity: 0.6,
  transition: 'opacity 150ms',
  '*:hover > &': { opacity: 1 },
})

const stargazerCard = css({ gap: '1rem', paddingBlock: '1rem', boxShadow: 'none' })
const stargazerHeader = css({ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingInline: '1rem' })
const stargazerList = css({ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', paddingInline: '1rem' })
const stargazerLink = css({
  padding: '0.375rem',
  transition: 'background-color 150ms',
  '&:hover': { backgroundColor: 'color-mix(in oklab, var(--accent) 50%, transparent)' },
})
const avatar = css({
  width: '36px',
  height: '36px',
  borderRadius: '9999px',
  boxShadow: '0 0 0 1px var(--border)',
  transition: 'all 150ms',
  '*:hover > &': { scale: '1.1', boxShadow: '0 0 0 1px color-mix(in oklab, var(--foreground) 30%, transparent)' },
})

const outro = css({
  alignItems: 'center',
  gap: '1rem',
  paddingBlock: '4rem',
  '@media (min-width: 48rem)': { paddingBlock: '5rem' },
  '@media (min-width: 64rem)': { paddingBlock: '6rem' },
})
const actions = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.75rem',
})

export interface SponsorsPageProps {
  pathname: string
  nav: SiteNav
  stars?: number
  stargazers: Stargazer[]
}

export function SponsorsPage(handle: Handle<SponsorsPageProps>) {
  return () => {
    let { stargazers } = handle.props
    return (
      <Document title="Sponsors" description={description}>
        <div mix={shell}>
          <SiteHeader {...handle.props} />
          <main style={{ display: 'flex', flex: '1 1 0%', flexDirection: 'column' }}>
            <section mix={containerWrapper}>
              <div mix={[container, narrow, hero]}>
                <h1 mix={title}>Support the project</h1>
                <p mix={lead}>
                  {SITE.NAME} is an open registry of shadcn/ui components for Remix 3. Every component is free and
                  that’s not changing.
                </p>
                <p mix={note}>
                  I’m not going to paywall features or gate components behind a sponsorship tier. But if {SITE.NAME}{' '}
                  made your project better, or you just like that this exists in the open, sponsoring is a nice way to
                  say so. It helps me justify spending real time on it instead of treating it like a side-of-desk thing.
                </p>
                <p mix={note}>
                  Any amount is genuinely appreciated. And if money’s not your thing, starring the repo or sharing
                  something you liked works too.
                </p>
                <a
                  href={LINK.SPONSOR}
                  data-sound="heart"
                  target="_blank"
                  rel="noopener noreferrer"
                  mix={[buttonVariants({ size: 'lg' }), smallIcon, css({ marginTop: '1rem' })]}
                >
                  <HeartIcon />
                  Sponsor on GitHub
                  <ExternalLinkIcon />
                </a>
              </div>
            </section>

            <section mix={containerWrapper}>
              <div mix={[container, narrow]}>
                {TIERS.map((tier) => (
                  <SponsorTier tier={tier} />
                ))}
              </div>
            </section>

            {stargazers.length > 0 ? (
              <section mix={containerWrapper}>
                <div mix={[container, narrow, css({ paddingTop: '1.5rem' })]}>
                  <Card mix={stargazerCard}>
                    <CardHeader mix={stargazerHeader}>
                      <h3
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.025em',
                        }}
                      >
                        Stargazers
                      </h3>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontVariantNumeric: 'tabular-nums',
                          color: 'var(--muted-foreground)',
                        }}
                      >
                        {stargazers.length}
                      </span>
                    </CardHeader>
                    <CardContent mix={stargazerList}>
                      {stargazers.map((user) => (
                        <a
                          href={`https://github.com/${user.login}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={user.login}
                          mix={stargazerLink}
                        >
                          <img
                            src={`${user.avatar_url}&s=72`}
                            alt={user.login}
                            width={36}
                            height={36}
                            loading="lazy"
                            mix={avatar}
                          />
                        </a>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </section>
            ) : null}

            <section mix={containerWrapper}>
              <div mix={[container, css({ display: 'flex', flexDirection: 'column' }), outro]}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textAlign: 'center',
                  }}
                >
                  <h2 style={{ fontSize: '1.125rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
                    Want to back the project?
                  </h2>
                  <p mix={[note, css({ maxWidth: '24rem' })]}>
                    Every bit helps — whether it’s a sponsorship, a star, or sharing something you found useful.
                  </p>
                </div>
                <div mix={actions}>
                  <a
                    href={LINK.SPONSOR}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-sound="heart"
                    mix={buttonVariants()}
                  >
                    <HeartIcon />
                    Become a Sponsor
                  </a>
                  <a
                    href={withUtm(LINK.GITHUB)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-sound="star"
                    mix={buttonVariants({ variant: 'outline' })}
                  >
                    <StarIcon />
                    Star on GitHub
                  </a>
                </div>
              </div>
            </section>
          </main>
          <SiteFooter />
        </div>
      </Document>
    )
  }
}

function SponsorTier(handle: Handle<{ tier: Tier }>) {
  return () => {
    let { tier } = handle.props
    let { colors } = tier
    let empty = Math.max(0, tier.slots - tier.sponsors.length)
    let rivetBackground = `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.5), transparent 50%), ${colors.bg}`
    return (
      <div mix={tierStyles}>
        <div mix={plaque} style={{ background: colors.bg }}>
          <span mix={rivet} style={{ left: '0.625rem', background: rivetBackground }} />
          <span mix={rivet} style={{ right: '0.625rem', background: rivetBackground }} />
          <h3 mix={plaqueTitle} style={{ color: colors.text }}>
            {tier.name}
          </h3>
        </div>
        <div mix={slotGrid} style={{ '--slots': String(Math.min(tier.slots, 4)) }}>
          {tier.sponsors.map((sponsor) => (
            <a
              href={sponsor.href}
              target="_blank"
              rel="noopener noreferrer"
              mix={[slot, filledSlot]}
              style={{ backgroundColor: colors.slotBg, borderColor: colors.slotBorder }}
            >
              {sponsor.logo ? (
                <img src={sponsor.logo} alt={sponsor.name} mix={sponsorLogo} />
              ) : (
                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{sponsor.name}</span>
              )}
            </a>
          ))}
          {Array.from({ length: empty }, () => (
            <a
              href={LINK.SPONSOR}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Become a ${tier.name} sponsor`}
              mix={[slot, emptySlot]}
              style={{ borderColor: colors.slotBorder, color: colors.border }}
            >
              <PlusIcon />
            </a>
          ))}
        </div>
      </div>
    )
  }
}
