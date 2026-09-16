import { css } from 'remix/ui'

import { routes } from '../../routes.ts'
import { componentDocs } from '../../ui/component-catalog.ts'
import { DocsShell, docsPageStyles } from '../../ui/docs-shell.tsx'
import { Document } from '../../ui/document.tsx'

const actionStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
  marginTop: '30px',
  '& a': {
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: '42px',
    padding: '0 16px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: 650,
  },
  '& a:first-child': { backgroundColor: 'var(--foreground)', color: 'var(--background)' },
  '& a:last-child': { border: '1px solid var(--border)' },
})

const principleGridStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '14px',
  marginTop: '24px',
  '@media (max-width: 640px)': { gridTemplateColumns: '1fr' },
})

const principleStyles = css({
  padding: '20px',
  border: '1px solid var(--border)',
  borderRadius: '12px',
  backgroundColor: 'var(--card)',
  '& strong': { display: 'block', marginBottom: '7px', fontSize: '14px' },
  '& p': { margin: 0, fontSize: '13px', lineHeight: 1.65 },
})

const noteStyles = css({
  marginTop: '24px',
  padding: '18px 20px',
  border: '1px solid color-mix(in srgb, var(--brand) 35%, var(--border))',
  borderRadius: '10px',
  backgroundColor: 'var(--brand-soft)',
  color: 'var(--foreground)',
  fontSize: '14px',
  lineHeight: 1.65,
})

export function DocsOverviewPage() {
  return () => (
    <Document
      title="Introduction — shadcn/remix"
      description="An open-code component system built for the Remix 3 UI runtime."
    >
      <DocsShell>
        <p mix={docsPageStyles.eyebrow}>Introduction</p>
        <h1 mix={docsPageStyles.title}>Open-code components for the Remix runtime.</h1>
        <p mix={docsPageStyles.description}>
          shadcn/remix adapts the principles of shadcn/ui to Remix 3: accessible headless behavior,
          carefully chosen visual defaults, and component source that stays in your application.
        </p>
        <div mix={actionStyles}>
          <a href={routes.docs.components.index.href()}>Browse {componentDocs.length} components →</a>
          <a href="https://github.com/remix-run/remix/tree/main/packages/ui">Read Remix UI source ↗</a>
        </div>

        <section mix={docsPageStyles.section}>
          <h2>Not a package wall</h2>
          <p>
            Components live in <code>app/ui</code>. They compose the first-party Remix UI primitives
            instead of hiding them behind a second runtime. Change the styles, markup, and public
            API when your product needs something different.
          </p>
          <div mix={principleGridStyles}>
            <article mix={principleStyles}>
              <strong>Open code</strong>
              <p>The component source is the product. No wrapper package owns your final markup.</p>
            </article>
            <article mix={principleStyles}>
              <strong>Progressive enhancement</strong>
              <p>Native controls and server-rendered HTML remain the default behavior.</p>
            </article>
            <article mix={principleStyles}>
              <strong>Composable behavior</strong>
              <p>Remix mixins attach accessibility, events, styling, refs, and animation.</p>
            </article>
            <article mix={principleStyles}>
              <strong>Selective hydration</strong>
              <p>Only a client entry and its interactive subtree ship behavior to the browser.</p>
            </article>
          </div>
        </section>

        <section mix={docsPageStyles.section}>
          <h2>The Remix component model</h2>
          <p>
            Remix components have a setup phase and a render phase. State is plain JavaScript in
            setup scope; <code>handle.update()</code> reruns the returned render function.
          </p>
          <pre mix={docsPageStyles.code}>{`import { on, type Handle } from 'remix/ui'\n\nfunction Counter(handle: Handle) {\n  let count = 0\n\n  return () => (\n    <button mix={on('click', () => {\n      count++\n      handle.update()\n    })}>\n      Count: {count}\n    </button>\n  )\n}`}</pre>
        </section>

        <section mix={docsPageStyles.section}>
          <h2>Hydrate the interaction boundary</h2>
          <p>
            Static components do not need browser JavaScript. Wrap the smallest interactive example
            or feature in <code>clientEntry()</code>; serializable children can still compose the full UI.
          </p>
          <pre mix={docsPageStyles.code}>{`import { clientEntry, type Handle, type SerializableProps } from 'remix/ui'\n\ninterface PreviewProps extends SerializableProps {\n  slug: string\n}\n\nexport const Preview = clientEntry(\n  import.meta.url,\n  function Preview(handle: Handle<PreviewProps>) {\n    return () => <Example slug={handle.props.slug} />\n  },\n)`}</pre>
          <div mix={noteStyles}>
            The documentation site itself is a Remix app. Routes return streamed HTML, the asset
            server resolves browser modules, and previews hydrate independently from the surrounding page.
          </div>
        </section>
      </DocsShell>
    </Document>
  )
}
