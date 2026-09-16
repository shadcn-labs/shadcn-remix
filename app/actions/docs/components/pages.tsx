import type { Handle } from 'remix/ui'
import { css } from 'remix/ui'

import { ComponentPreview } from '../../../assets/component-preview.tsx'
import { routes } from '../../../routes.ts'
import {
  componentCategories,
  componentDocs,
  type ComponentDoc,
} from '../../../ui/component-catalog.ts'
import { DocsShell, docsPageStyles } from '../../../ui/docs-shell.tsx'
import { Document } from '../../../ui/document.tsx'

const gridStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '12px',
  marginTop: '24px',
  '@media (max-width: 650px)': { gridTemplateColumns: '1fr' },
})

const cardStyles = css({
  display: 'block',
  minHeight: '132px',
  padding: '20px',
  border: '1px solid var(--border)',
  borderRadius: '12px',
  backgroundColor: 'var(--card)',
  color: 'var(--foreground)',
  textDecoration: 'none',
  transition: 'border-color 150ms ease, transform 150ms ease, box-shadow 150ms ease',
  '&:hover': {
    borderColor: 'color-mix(in srgb, var(--foreground) 32%, var(--border))',
    transform: 'translateY(-2px)',
    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.08)',
  },
  '& strong': { display: 'block', marginBottom: '8px', fontSize: '15px' },
  '& span': { color: 'var(--muted-foreground)', fontSize: '13px', lineHeight: 1.55 },
})

const categoryHeadingStyles = css({
  display: 'flex',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  margin: '56px 0 0',
  paddingBottom: '12px',
  borderBottom: '1px solid var(--border)',
  '& h2': { margin: 0, fontSize: '20px', letterSpacing: '-0.02em' },
  '& span': { color: 'var(--muted-foreground)', fontSize: '12px' },
})

const previewFrameStyles = css({
  display: 'grid',
  placeItems: 'center',
  minHeight: '360px',
  marginTop: '32px',
  padding: '48px clamp(22px, 6vw, 64px)',
  border: '1px solid var(--border)',
  borderRadius: '14px',
  backgroundImage:
    'radial-gradient(circle at 50% 20%, color-mix(in srgb, var(--brand) 7%, transparent), transparent 46%)',
  overflow: 'visible',
  '@media (max-width: 560px)': { minHeight: '300px', padding: '30px 18px' },
})

const sourceMetaStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  marginTop: '24px',
  '& code': {
    padding: '5px 8px',
    border: '1px solid var(--border)',
    borderRadius: '6px',
    backgroundColor: 'var(--muted)',
    fontSize: '12px',
  },
})

const pagerStyles = css({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '12px',
  marginTop: '64px',
  '& a': {
    padding: '16px',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    textDecoration: 'none',
    fontSize: '13px',
  },
  '& a:last-child': { textAlign: 'right' },
  '& a:hover': { backgroundColor: 'var(--accent)' },
})

export function ComponentsIndexPage() {
  return () => (
    <Document
      title="Components — shadcn/remix"
      description="Open-code components composed from Remix UI primitives."
    >
      <DocsShell activeSlug="components">
        <p mix={docsPageStyles.eyebrow}>Components</p>
        <h1 mix={docsPageStyles.title}>Beautiful defaults. Source included.</h1>
        <p mix={docsPageStyles.description}>
          Every component is a local Remix component. Use it as shipped, then change the source
          when your product needs a different contract.
        </p>

        {componentCategories.map((category) => {
          let entries = componentDocs.filter((component) => component.category === category)
          return (
            <section key={category}>
              <div mix={categoryHeadingStyles}>
                <h2>{category}</h2>
                <span>{entries.length} components</span>
              </div>
              <div mix={gridStyles}>
                {entries.map((component) => (
                  <a
                    key={component.slug}
                    href={routes.docs.components.show.href({ slug: component.slug })}
                    mix={cardStyles}
                  >
                    <strong>{component.title}</strong>
                    <span>{component.description}</span>
                  </a>
                ))}
              </div>
            </section>
          )
        })}
      </DocsShell>
    </Document>
  )
}

export function ComponentPage(handle: Handle<{ component: ComponentDoc }>) {
  return () => {
    let { component } = handle.props
    let index = componentDocs.findIndex((entry) => entry.slug === component.slug)
    let previous = index > 0 ? componentDocs[index - 1] : undefined
    let next = index < componentDocs.length - 1 ? componentDocs[index + 1] : undefined
    let importNames = component.exports.join(', ')
    let importCode = `import { ${importNames} } from './ui/${component.slug}.tsx'`

    return (
      <Document title={`${component.title} — shadcn/remix`} description={component.description}>
        <DocsShell activeSlug={component.slug}>
          <p mix={docsPageStyles.eyebrow}>{component.category}</p>
          <h1 mix={docsPageStyles.title}>{component.title}</h1>
          <p mix={docsPageStyles.description}>{component.description}</p>

          <section aria-label={`${component.title} preview`} mix={previewFrameStyles}>
            <ComponentPreview slug={component.slug} />
          </section>

          <section mix={docsPageStyles.section}>
            <h2>Usage</h2>
            <p>
              Import the component source directly. Put interactive compositions inside the
              smallest appropriate <code>clientEntry()</code> boundary.
            </p>
            <pre mix={docsPageStyles.code}>{importCode}</pre>
            <div mix={sourceMetaStyles}>
              {component.exports.map((exportName) => <code key={exportName}>{exportName}</code>)}
            </div>
          </section>

          <section mix={docsPageStyles.section}>
            <h2>Architecture</h2>
            <p>
              The visual layer stays in <code>app/ui/{component.slug}.tsx</code>. Native controls and
              Remix UI primitives own semantics and keyboard behavior; application state stays in
              the feature that composes the component.
            </p>
          </section>

          <nav aria-label="Adjacent components" mix={pagerStyles}>
            {previous ? (
              <a href={routes.docs.components.show.href({ slug: previous.slug })}>← {previous.title}</a>
            ) : <span />}
            {next ? (
              <a href={routes.docs.components.show.href({ slug: next.slug })}>{next.title} →</a>
            ) : <span />}
          </nav>
        </DocsShell>
      </Document>
    )
  }
}

export function ComponentNotFoundPage(handle: Handle<{ slug: string }>) {
  return () => (
    <Document title="Component not found — shadcn/remix">
      <DocsShell>
        <p mix={docsPageStyles.eyebrow}>404</p>
        <h1 mix={docsPageStyles.title}>Component not found.</h1>
        <p mix={docsPageStyles.description}>
          No component is registered as <code>{handle.props.slug}</code>.
        </p>
        <p><a href={routes.docs.components.index.href()}>Return to all components →</a></p>
      </DocsShell>
    </Document>
  )
}
