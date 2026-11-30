import { css, type Handle } from 'remix/component'

import { routes } from '../routes.ts'
import { buttonVariants } from '../ui/button.tsx'
import { ArrowRightIcon, LayoutGridIcon } from '../ui/icons.tsx'
import { CommandBox } from '../ui/site/command-box.tsx'
import type { SiteNav } from '../ui/site/constants.ts'
import { CopyButton } from '../ui/site/copy-button.tsx'
import { SiteFooter, SiteHeader } from '../ui/site/site-header.tsx'
import { container, containerWrapper } from '../ui/site/styles.ts'
import { componentDocs } from './docs/components/content/index.ts'
import { Document } from './document.tsx'
import { MessageScrollerDemo } from './public/home-chat.tsx'
import {
  ClaimableBalance,
  ContributionHistory,
  DividendIncome,
  NewMilestone,
  PayoutThreshold,
} from './public/home-finance.tsx'
import { NotificationSettings, PaymentMethods } from './public/home-payments.tsx'
import { ComponentSampler, SavingsTargets, ShowcaseNavigation } from './public/home-sampler.tsx'
import { AccountAccess, AnalyticsCard, EmptyDistributeTrack, PowerUsage, QrConnect } from './public/home-studio.tsx'

interface HomePageProps {
  pathname: string
  nav: SiteNav
  stars?: number
  origin: string
}

const shellStyles = css({
  position: 'relative',
  display: 'flex',
  minHeight: '100svh',
  flexDirection: 'column',
  backgroundColor: 'var(--background)',
})

const heroStyles = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1rem',
  paddingBlock: '2rem',
  textAlign: 'center',
  '@media (min-width: 48rem)': { paddingBlock: '4rem' },
  '@media (min-width: 64rem)': { paddingBlock: '5rem' },
})

const titleStyles = css({
  maxWidth: '56rem',
  backgroundImage:
    'linear-gradient(to bottom, var(--foreground), var(--foreground), color-mix(in oklab, var(--foreground) 65%, transparent))',
  backgroundClip: 'text',
  color: 'transparent',
  fontSize: '1.875rem',
  lineHeight: 1.25,
  fontWeight: 600,
  letterSpacing: '-0.025em',
  textWrap: 'balance',
  '@media (min-width: 64rem)': { lineHeight: 1.1 },
  '@media (min-width: 80rem)': { fontSize: '3rem', letterSpacing: '-0.05em' },
})

/** shadcn/ui `PageHeaderDescription`. */
const descriptionStyles = css({
  maxWidth: '48rem',
  fontSize: '1rem',
  lineHeight: 1.5,
  textWrap: 'balance',
  color: 'var(--foreground)',
  '@media (min-width: 40rem)': { fontSize: '1.125rem', lineHeight: 'calc(1.75 / 1.125)' },
})

const commandBoxSlot = css({ marginTop: '1rem', display: 'flex', width: '100%', justifyContent: 'center' })

const ctasStyles = css({
  marginTop: '1rem',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '1rem',
})
const ctaIcon = css({ '@media (width < 40rem)': { '& svg': { display: 'none' } } })

/** Every installable component, alphabetical, for the command box to cycle through. */
const REGISTRY_ITEM_NAMES = componentDocs.map((doc) => doc.slug).toSorted((a, b) => a.localeCompare(b, 'en'))

/** shadcn-cssinjs `CardsDemo`: a muted band, cards cut off under a fade at the bottom. */
const showcaseCanvas = css({
  '--gap': '2rem',
  position: 'relative',
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  overflow: 'hidden',
  backgroundColor: 'var(--muted)',
  padding: '3rem',
  paddingBottom: 0,
  '.dark &': { backgroundColor: 'var(--background)' },
  '@media (min-width: 64rem)': { '--gap': '1.5rem', padding: '1.5rem', paddingBottom: 0 },
  '@media (min-width: 118.75rem)': { '--gap': '2.5rem', padding: '3rem', paddingBottom: 0 },
  // The sibling's cards are the shadcn base Card: a hairline ring, no drop shadow, `rounded-md`.
  // Scoped here so the registry's new-york-v4 Card keeps its own look everywhere else.
  '& [data-slot="card"]': {
    width: '100%',
    overflow: 'hidden',
    borderWidth: '0 !important',
    borderRadius: 'calc(var(--radius) - 2px) !important',
    boxShadow: '0 0 0 1px color-mix(in oklab, var(--foreground) 10%, transparent) !important',
  },
})

/** Tints the band from the page background into muted behind the first row (light mode only). */
const showcaseTopFade = css({
  position: 'absolute',
  insetInline: 0,
  top: 0,
  zIndex: '1',
  height: '30rem',
  backgroundImage: 'linear-gradient(to bottom, var(--background), var(--muted), transparent)',
  pointerEvents: 'none',
  '.dark &': { display: 'none' },
})

/** Fades the bottom of the cards into the page background. */
const showcaseBottomFade = css({
  position: 'absolute',
  insetInline: 0,
  bottom: 0,
  zIndex: '20',
  height: '12rem',
  backgroundImage:
    'linear-gradient(to top, var(--background), color-mix(in oklab, var(--muted) 80%, transparent), transparent)',
  pointerEvents: 'none',
  '.dark &': {
    backgroundImage:
      'linear-gradient(to top, var(--background), color-mix(in oklab, var(--background) 80%, transparent), transparent)',
  },
  '@media (min-width: 64rem)': { height: '20rem' },
  '@media (min-width: 80rem)': { height: '16rem' },
})

const showcaseGrid = css({
  position: 'relative',
  zIndex: '10',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: 'var(--gap)',
  width: '100%',
  marginInline: 'auto',
  '@media (min-width: 48rem)': { maxWidth: '48rem', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
  '@media (min-width: 64rem)': { maxWidth: 'none', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' },
  '@media (min-width: 80rem)': { maxWidth: '1600px' },
  '@media (min-width: 87.5rem)': { gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' },
  '@media (min-width: 96rem)': { maxWidth: '1900px' },
  '@media (min-width: 118.75rem)': { gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' },
})

const showcaseStack = css({ display: 'flex', flexDirection: 'column', gap: 'var(--gap)' })
const activityStack = css({ '@media (width < 64rem)': { display: 'none' } })
const goalsStack = css({ '@media (width < 87.5rem)': { display: 'none' } })
const connectStack = css({ '@media (width < 48rem)': { display: 'none' } })
const studioStack = css({ '@media (width < 118.75rem)': { display: 'none' } })

export function HomePage(handle: Handle<HomePageProps>) {
  return () => {
    let { pathname, nav, stars, origin } = handle.props
    let registry = `${origin}/r/`
    let prompt = `Use the shadcn-remix registry (${origin}${routes.registry.index.href()}) to add Remix 3 components to my app. Install with \`npx shadcn@latest add ${registry}<name>.json\`; components live in app/ui and use remix/component css() mixins.`

    return (
      <Document>
        <div mix={shellStyles}>
          <SiteHeader pathname={pathname} nav={nav} stars={stars} />
          <main style={{ display: 'flex', flex: '1 1 0%', flexDirection: 'column' }}>
            <section mix={[containerWrapper, css({ position: 'relative' })]}>
              <div mix={[container, heroStyles]}>
                <h1 mix={titleStyles}>The Foundation for your Design System</h1>
                <p mix={descriptionStyles}>
                  A set of beautifully designed components that you can customize, extend, and build on. Start here then
                  make it your own. Open Source. Open Code.
                </p>

                <div mix={commandBoxSlot}>
                  <CommandBox registry={registry} names={REGISTRY_ITEM_NAMES} />
                </div>

                <div mix={ctasStyles}>
                  <a href={routes.docs.installation.href()} data-sound="click" mix={[buttonVariants(), ctaIcon]}>
                    Get Started
                    <ArrowRightIcon />
                  </a>
                  <a
                    href={routes.docs.components.index.href()}
                    data-sound="click"
                    mix={[buttonVariants({ variant: 'outline' }), ctaIcon]}
                  >
                    <LayoutGridIcon />
                    Browse Components
                  </a>
                </div>
                <CopyButton value={prompt} appearance="prompt" label="Copy prompt for your agent" />
              </div>
            </section>

            <section aria-label="Component showcase" mix={showcaseCanvas}>
              <div aria-hidden="true" mix={showcaseTopFade} />
              <div mix={showcaseGrid}>
                <div mix={showcaseStack}>
                  <ComponentSampler />
                  <ShowcaseNavigation />
                  <SavingsTargets />
                </div>
                <div mix={[showcaseStack, activityStack]}>
                  <ContributionHistory />
                  <ClaimableBalance />
                  <DividendIncome />
                </div>
                <div mix={[showcaseStack, goalsStack]}>
                  <NewMilestone />
                  <PayoutThreshold />
                  <AccountAccess />
                </div>
                <div mix={[showcaseStack, connectStack]}>
                  <QrConnect />
                  <MessageScrollerDemo />
                  <PaymentMethods />
                </div>
                <div mix={[showcaseStack, studioStack]}>
                  <EmptyDistributeTrack />
                  <AnalyticsCard />
                  <NotificationSettings />
                  <PowerUsage />
                </div>
              </div>
              <div aria-hidden="true" mix={showcaseBottomFade} />
            </section>
          </main>
          <SiteFooter />
        </div>
      </Document>
    )
  }
}
