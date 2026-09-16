import type { Handle } from 'remix/ui'
import { css } from 'remix/ui'

import { routes } from '../routes.ts'
import { componentDocs } from './component-catalog.ts'
import { Document } from './document.tsx'

const pageStyles = css({
  minHeight: '100dvh',
  overflow: 'hidden',
  backgroundImage:
    'radial-gradient(circle at 20% 10%, color-mix(in srgb, var(--brand) 14%, transparent), transparent 34%), radial-gradient(circle at 85% 32%, color-mix(in srgb, var(--foreground) 6%, transparent), transparent 28%)',
})

const headerStyles = css({
  display: 'flex',
  alignItems: 'center',
  width: 'min(1180px, calc(100% - 40px))',
  height: '72px',
  margin: '0 auto',
  borderBottom: '1px solid var(--border)',
})

const brandStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '10px',
  color: 'var(--foreground)',
  textDecoration: 'none',
  fontWeight: 720,
  letterSpacing: '-0.025em',
})

const markStyles = css({
  display: 'inline-grid',
  placeItems: 'center',
  width: '30px',
  height: '30px',
  borderRadius: '9px',
  backgroundColor: 'var(--foreground)',
  color: 'var(--background)',
  fontFamily: 'ui-monospace, monospace',
  fontSize: '13px',
})

const navStyles = css({
  display: 'flex',
  gap: '6px',
  marginLeft: 'auto',
  '& a': {
    padding: '8px 11px',
    borderRadius: '7px',
    color: 'var(--muted-foreground)',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: 520,
  },
  '& a:hover': { color: 'var(--foreground)', backgroundColor: 'var(--accent)' },
})

const heroStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.05fr) minmax(380px, 0.95fr)',
  alignItems: 'center',
  gap: '72px',
  width: 'min(1180px, calc(100% - 40px))',
  minHeight: 'calc(100dvh - 72px)',
  margin: '0 auto',
  padding: '80px 0 110px',
  '@media (max-width: 900px)': { gridTemplateColumns: '1fr', gap: '56px', paddingTop: '64px' },
})

const eyebrowStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '9px',
  marginBottom: '24px',
  padding: '7px 11px',
  border: '1px solid color-mix(in srgb, var(--brand) 35%, var(--border))',
  borderRadius: '999px',
  backgroundColor: 'var(--brand-soft)',
  color: 'var(--brand)',
  fontSize: '12px',
  fontWeight: 700,
  letterSpacing: '0.02em',
})

const headlineStyles = css({
  margin: 0,
  maxWidth: '720px',
  fontSize: 'clamp(48px, 7.3vw, 86px)',
  fontWeight: 790,
  lineHeight: 0.98,
  letterSpacing: '-0.065em',
  textWrap: 'balance',
})

const leadStyles = css({
  maxWidth: '630px',
  margin: '28px 0 0',
  color: 'var(--muted-foreground)',
  fontSize: 'clamp(17px, 2vw, 20px)',
  lineHeight: 1.65,
})

const actionsStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '12px',
  marginTop: '34px',
  '& a': {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '44px',
    padding: '0 18px',
    borderRadius: '9px',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: 650,
  },
  '& a:first-child': {
    backgroundColor: 'var(--foreground)',
    color: 'var(--background)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.16)',
  },
  '& a:last-child': { border: '1px solid var(--border)', backgroundColor: 'var(--background)' },
})

const principlesStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: '18px',
  marginTop: '58px',
  '& div': { borderLeft: '1px solid var(--border)', paddingLeft: '16px' },
  '& strong': { display: 'block', fontSize: '13px', marginBottom: '5px' },
  '& span': { color: 'var(--muted-foreground)', fontSize: '12px', lineHeight: 1.5 },
  '@media (max-width: 580px)': { gridTemplateColumns: '1fr', gap: '14px' },
})

const previewStyles = css({
  position: 'relative',
  padding: '14px',
  border: '1px solid var(--border)',
  borderRadius: '22px',
  background: 'color-mix(in srgb, var(--card) 88%, transparent)',
  boxShadow: '0 30px 90px rgba(0, 0, 0, 0.13)',
  transform: 'rotate(1.2deg)',
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: '-34px',
    zIndex: -1,
    borderRadius: '44px',
    background: 'radial-gradient(circle, color-mix(in srgb, var(--brand) 17%, transparent), transparent 68%)',
  },
  '@media (max-width: 900px)': { width: 'min(620px, 100%)', margin: '0 auto', transform: 'none' },
})

const windowStyles = css({
  overflow: 'hidden',
  border: '1px solid var(--border)',
  borderRadius: '13px',
  backgroundColor: 'var(--background)',
})

const windowBarStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  height: '42px',
  padding: '0 14px',
  borderBottom: '1px solid var(--border)',
  '& i': { width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--border)' },
  '& span': { marginLeft: 'auto', color: 'var(--muted-foreground)', fontSize: '10px' },
})

const canvasStyles = css({
  display: 'grid',
  placeItems: 'center',
  minHeight: '240px',
  padding: '40px',
  backgroundImage:
    'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
  backgroundSize: '24px 24px',
})

const sampleCardStyles = css({
  width: '100%',
  maxWidth: '310px',
  padding: '22px',
  border: '1px solid var(--border)',
  borderRadius: '13px',
  backgroundColor: 'var(--card)',
  boxShadow: '0 16px 42px rgba(0, 0, 0, 0.13)',
  '& h2': { margin: 0, fontSize: '16px', letterSpacing: '-0.02em' },
  '& p': { margin: '7px 0 18px', color: 'var(--muted-foreground)', fontSize: '13px', lineHeight: 1.55 },
  '& button': {
    width: '100%',
    height: '38px',
    border: 0,
    borderRadius: '8px',
    backgroundColor: 'var(--foreground)',
    color: 'var(--background)',
    fontSize: '13px',
    fontWeight: 650,
  },
})

const codeStyles = css({
  margin: 0,
  padding: '20px 22px',
  overflowX: 'auto',
  backgroundColor: 'var(--code)',
  color: 'var(--code-foreground)',
  fontFamily: "'SFMono-Regular', Consolas, monospace",
  fontSize: '11px',
  lineHeight: 1.75,
  whiteSpace: 'pre',
})

export function HomePage(_handle: Handle) {
  return () => (
    <Document
      title="shadcn/remix — Open-code components for Remix 3"
      description="Beautiful, accessible, open-code components built on Remix UI primitives."
    >
      <div mix={pageStyles}>
        <header mix={headerStyles}>
          <a href={routes.home.href()} mix={brandStyles}>
            <span aria-hidden="true" mix={markStyles}>s/</span>
            <span>shadcn/remix</span>
          </a>
          <nav aria-label="Primary navigation" mix={navStyles}>
            <a href={routes.docs.index.href()}>Docs</a>
            <a href={routes.docs.components.index.href()}>Components</a>
          </nav>
        </header>

        <main mix={heroStyles}>
          <section>
            <div mix={eyebrowStyles}>
              <span aria-hidden="true">◆</span>
              Remix 3 · open code · {componentDocs.length} components
            </div>
            <h1 mix={headlineStyles}>The component system Remix deserves.</h1>
            <p mix={leadStyles}>
              Beautiful defaults on top of <code>remix/ui</code>. Copy the source, own the code,
              and hydrate only the interactions your page needs.
            </p>
            <div mix={actionsStyles}>
              <a href={routes.docs.index.href()}>Read the docs →</a>
              <a href={routes.docs.components.index.href()}>Browse components</a>
            </div>
            <div mix={principlesStyles}>
              <div><strong>Server first</strong><span>Useful HTML before JavaScript runs.</span></div>
              <div><strong>Headless core</strong><span>Accessibility from Remix UI primitives.</span></div>
              <div><strong>Open code</strong><span>No package wall between you and the source.</span></div>
            </div>
          </section>

          <section aria-label="Component preview" mix={previewStyles}>
            <div mix={windowStyles}>
              <div mix={windowBarStyles}>
                <i /><i /><i />
                <span>app/ui/card.tsx</span>
              </div>
              <div mix={canvasStyles}>
                <div mix={sampleCardStyles}>
                  <h2>Ship with confidence</h2>
                  <p>Accessible interaction, themeable tokens, and source you can change.</p>
                  <button type="button">Explore the registry</button>
                </div>
              </div>
              <pre mix={codeStyles}>{`import { Button } from './ui/button.tsx'\n\nfunction Actions() {\n  return () => <Button>Deploy project</Button>\n}`}</pre>
            </div>
          </section>
        </main>
      </div>
    </Document>
  )
}
