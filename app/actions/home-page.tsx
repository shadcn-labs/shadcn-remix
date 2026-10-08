import { css, type Handle } from 'remix/component'

import { routes } from '../routes.ts'
import { badgeVariants } from '../ui/badge.tsx'
import { buttonVariants } from '../ui/button.tsx'
import { ArrowRightIcon, LayoutGridIcon } from '../ui/icons.tsx'
import type { SiteNav } from '../ui/site/constants.ts'
import { CopyButton } from '../ui/site/copy-button.tsx'
import { SiteTabs } from '../ui/site/site-tabs.tsx'
import { SiteFooter, SiteHeader } from '../ui/site/site-header.tsx'
import { PACKAGE_MANAGER_STORAGE_KEY, type PackageManager } from '../ui/site/constants.ts'
import { container, containerWrapper } from '../ui/site/styles.ts'
import type { LoadedExample } from './docs/components/examples.ts'
import { Document } from './document.tsx'

export interface HomePageProps {
  pathname: string
  nav: SiteNav
  stars?: number
  origin: string
  showcase: Array<LoadedExample & { title: string }>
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
  paddingBlock: '4rem',
  textAlign: 'center',
  '@media (min-width: 48rem)': { paddingBlock: '5rem' },
  '@media (min-width: 64rem)': { paddingBlock: '6rem' },
})

const titleStyles = css({
  maxWidth: '80rem',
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

const descriptionStyles = css({
  maxWidth: '42rem',
  fontSize: '1.125rem',
  lineHeight: 1.625,
  textWrap: 'balance',
  color: 'var(--muted-foreground)',
  '@media (min-width: 40rem)': { fontSize: '1.25rem' },
})

const smBreak = css({ display: 'none', '@media (min-width: 40rem)': { display: 'block' } })

const commandBoxStyles = css({
  position: 'relative',
  marginTop: '1rem',
  width: '100%',
  maxWidth: '36rem',
  overflow: 'hidden',
  borderRadius: 'var(--radius)',
  backgroundColor: 'var(--code)',
  color: 'var(--code-foreground)',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
})

const commandHeaderStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  borderBottom: '1px solid color-mix(in oklab, var(--border) 50%, transparent)',
  paddingInline: '0.75rem',
  paddingBlock: '0.25rem',
})

const commandCodeStyles = css({
  display: 'block',
  translate: '0 -1px',
  paddingInline: '1rem',
  paddingBlock: '0.875rem',
  textAlign: 'left',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.875rem',
  color: 'var(--muted-foreground)',
  '& b': { fontWeight: 400, color: 'var(--foreground)' },
})

const ctasStyles = css({ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' })

const PM_ORDER: PackageManager[] = ['bun', 'npm', 'pnpm', 'yarn']
const PM_RUN: Record<PackageManager, string> = { bun: 'bunx --bun', npm: 'npx', pnpm: 'pnpm dlx', yarn: 'yarn' }

// --- Showcase --------------------------------------------------------------------------------

const showcaseStyles = css({
  overflow: 'hidden',
  borderRadius: 'calc(var(--radius) + 4px)',
  borderWidth: '1px',
  backgroundColor: 'var(--card)',
  '--tw-shadow': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  boxShadow: 'var(--tw-shadow)',
})

const windowBarStyles = css({
  position: 'relative',
  display: 'flex',
  height: '3rem',
  alignItems: 'center',
  borderBottomWidth: '1px',
  paddingInline: '1rem',
})

const dotStyles = css({ width: '0.75rem', height: '0.75rem', borderRadius: '9999px' })

const windowTitleStyles = css({
  position: 'absolute',
  left: '50%',
  translate: '-50% 0',
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--muted-foreground)',
  '& svg': { width: '1rem', height: '1rem' },
})

const showcaseBodyStyles = css({
  display: 'grid',
  '@media (min-width: 64rem)': { gridTemplateColumns: '14rem minmax(0, 1fr)' },
})

const showcaseNavStyles = css({
  display: 'none',
  borderRightWidth: '1px',
  '@media (min-width: 64rem)': { display: 'block' },
})

const showcaseHeadingStyles = css({
  display: 'flex',
  height: '2.75rem',
  alignItems: 'center',
  borderBottomWidth: '1px',
  paddingInline: '1rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  fontWeight: 500,
})

const showcasePreviewStyles = css({
  display: 'flex',
  minHeight: '32rem',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '2.5rem',
  '&[hidden]': { display: 'none' },
})

export function HomePage(handle: Handle<HomePageProps>) {
  return () => {
    let { pathname, nav, stars, origin, showcase } = handle.props
    let registry = `${origin}/r/`
    let prompt = `Use the shadcn/remix registry (${origin}${routes.registry.index.href()}) to add Remix 3 components to my app. Install with \`npx shadcn@latest add ${registry}<name>.json\`; components live in app/ui and use remix/component css() mixins.`
    let [first] = showcase

    return (
      <Document>
        <div mix={shellStyles}>
          <SiteHeader pathname={pathname} nav={nav} stars={stars} />
          <main style={{ display: 'flex', flex: '1 1 0%', flexDirection: 'column' }}>
            <section mix={[containerWrapper, css({ position: 'relative' })]}>
              <div mix={[container, heroStyles]}>
                <header style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ position: 'absolute', bottom: '100%', left: '50%', marginBottom: '1rem', display: 'flex', translate: '-50% 0' }}>
                    <a href={routes.docs.installation.href()} mix={[badgeVariants({ variant: 'secondary' }), css({ borderRadius: '9999px' })]}>
                      Now on Remix 3 <ArrowRightIcon />
                    </a>
                  </div>
                  <h1 mix={titleStyles}>Beautiful components, made simple</h1>
                  <p mix={descriptionStyles}>
                    The components you know from shadcn/ui, ported to Remix 3.{' '}
                    <br mix={smBreak} />
                    Built on remix/component and @remix-run/ui. Distributed via shadcn.
                  </p>
                </header>

                <div data-slot="site-tabs" mix={commandBoxStyles}>
                  <div mix={commandHeaderStyles}>
                    <SiteTabs
                      variant="package-manager"
                      storageKey={PACKAGE_MANAGER_STORAGE_KEY}
                      defaultValue="pnpm"
                      tabs={PM_ORDER.map((pm) => ({ value: pm, label: pm }))}
                    />
                  </div>
                  {PM_ORDER.map((pm) => (
                    <div data-tab-panel={pm} hidden={pm !== 'pnpm'}>
                      <pre>
                        <code mix={commandCodeStyles}>
                          <span style={{ userSelect: 'none' }}>$ </span>
                          {PM_RUN[pm]} shadcn add {registry}
                          <b>button.json</b>
                        </code>
                      </pre>
                      <CopyButton value={`${PM_RUN[pm]} shadcn add ${registry}button.json`} appearance="command" />
                    </div>
                  ))}
                </div>

                <div mix={ctasStyles}>
                  <a href={routes.docs.installation.href()} mix={[buttonVariants(), css({ paddingInline: '1rem' })]}>
                    Get Started
                    <ArrowRightIcon />
                  </a>
                  <a href={routes.docs.components.index.href()} mix={[buttonVariants({ variant: 'outline' }), css({ paddingInline: '1rem' })]}>
                    <LayoutGridIcon />
                    Browse Components
                  </a>
                </div>
                <CopyButton value={prompt} appearance="prompt" label="Copy prompt for your agent" />
              </div>
            </section>

            {first ? (
              <section mix={[containerWrapper, css({ paddingBottom: '3rem', '@media (min-width: 48rem)': { paddingBottom: '4rem' }, '@media (min-width: 64rem)': { paddingBottom: '6rem' } })]}>
                <div mix={container}>
                  <div data-slot="site-tabs" mix={showcaseStyles}>
                    <div mix={windowBarStyles}>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <span mix={dotStyles} style={{ backgroundColor: '#ff5f57' }} />
                        <span mix={dotStyles} style={{ backgroundColor: '#febc2e' }} />
                        <span mix={dotStyles} style={{ backgroundColor: '#28c840' }} />
                      </div>
                      <div mix={windowTitleStyles}>
                        <LayoutGridIcon />
                        app/ui
                      </div>
                    </div>
                    <div mix={showcaseBodyStyles}>
                      <div mix={showcaseNavStyles}>
                        <div mix={showcaseHeadingStyles}>Components</div>
                        <SiteTabs
                          variant="list"
                          defaultValue={first.name}
                          tabs={showcase.map((example) => ({ value: example.name, label: example.title }))}
                        />
                      </div>
                      <div>
                        {showcase.map((example) => {
                          let { Component } = example
                          return (
                            <div data-tab-panel={example.name} hidden={example !== first} mix={showcasePreviewStyles}>
                              <Component />
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            ) : null}
          </main>
          <SiteFooter />
        </div>
      </Document>
    )
  }
}
