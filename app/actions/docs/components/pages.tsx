import { css, type Handle } from 'remix/component'

import { routes } from '../../../routes.ts'
import { CodeBlock } from '../../../ui/site/code-block.tsx'
import type { NavLink, SiteNav } from '../../../ui/site/constants.ts'
import {
  CommandBlock,
  ComponentPreview,
  UnderlineTabs,
  commandsFor,
  installCommandsFor,
} from '../../../ui/site/docs-blocks.tsx'
import { DocsLayout } from '../../../ui/site/docs-layout.tsx'
import type { TocItem } from '../../../ui/site/docs-toc.tsx'
import { H2, H3, P, Step, Steps, Table, slugify } from '../../../ui/site/prose.tsx'
import { Document } from '../../document.tsx'
import type { DocsNeighbours } from '../navigation.ts'
import type { ComponentDoc } from './catalog.ts'
import { componentDocs } from './content/index.ts'
import type { LoadedExample } from './examples.ts'

export interface HighlightedCode {
  code: string
  html: string
}

interface ChromeProps {
  pathname: string
  nav: SiteNav
  stars?: number
}

/** Examples whose preview is a full app shell get a fixed-height frame instead of centering. */
const FULL_HEIGHT_EXAMPLES: Record<string, string> = { 'sidebar-demo': '600px' }

// ---------------------------------------------------------------------------------------------
// /docs/components/:slug
// ---------------------------------------------------------------------------------------------

export interface ComponentPageProps extends ChromeProps {
  url: string
  origin: string
  neighbours: DocsNeighbours
  doc: ComponentDoc
  examples: Array<LoadedExample & { full: HighlightedCode; peek: HighlightedCode }>
  source: HighlightedCode
  usage: { imports: HighlightedCode; code: HighlightedCode }
  notes: Array<HighlightedCode | undefined>
}

function ExamplePreview(handle: Handle<{ example: ComponentPageProps['examples'][number] }>) {
  return () => {
    let { example } = handle.props
    let { Component } = example
    return (
      <ComponentPreview
        preview={<Component />}
        code={<CodeBlock code={example.full.code} html={example.full.html} />}
        codePeek={<CodeBlock code={example.peek.code} html={example.peek.html} copy={false} />}
        height={FULL_HEIGHT_EXAMPLES[example.name]}
      />
    )
  }
}

export function ComponentPage(handle: Handle<ComponentPageProps>) {
  return () => {
    let { doc, examples, source, usage, notes, origin, neighbours } = handle.props
    let [hero, ...rest] = examples
    let restDocs = doc.examples.slice(1)
    let addCommand = commandsFor(`shadcn@latest add ${origin}${routes.registry.item.href({ name: doc.slug })}`)
    let deps = ['remix', ...(doc.dependencies ?? [])].join(' ')
    let primitive = doc.remixUiPrimitive
    let primitiveDocs = primitive && `https://github.com/remix-run/remix/blob/main/packages/ui/src/${primitive}/README.md`

    let toc: TocItem[] = [
      { id: 'installation', title: 'Installation', depth: 2 },
      { id: 'usage', title: 'Usage', depth: 2 },
      ...(doc.notes ?? []).map((note) => ({ id: slugify(note.title), title: note.title, depth: 2 })),
      ...(restDocs.length
        ? [
            { id: 'examples', title: 'Examples', depth: 2 },
            ...restDocs.map((example) => ({ id: slugify(example.title ?? example.name), title: example.title ?? example.name, depth: 3 })),
          ]
        : []),
      ...(doc.api?.length
        ? [
            { id: 'api-reference', title: 'API Reference', depth: 2 },
            ...doc.api.map((api) => ({ id: slugify(api.name), title: api.name, depth: 3 })),
          ]
        : []),
    ]

    return (
      <Document title={doc.title} description={doc.description}>
        <DocsLayout
          {...handle.props}
          title={doc.title}
          description={doc.description}
          links={primitiveDocs ? [
            { title: 'Docs', href: primitiveDocs },
            { title: 'API Reference', href: `${primitiveDocs}#remix-runui${primitive}` },
          ] : undefined}
          toc={toc}
          markdown={componentMarkdown(handle.props)}
          sourcePath={`app/actions/docs/components/content/${doc.slug}.ts`}
          previous={neighbours.previous}
          next={neighbours.next}
        >
          {hero ? <ExamplePreview example={hero} /> : null}

          <H2>Installation</H2>
          <UnderlineTabs
            tabs={[
              { value: 'cli', label: 'Command', content: <CommandBlock commands={addCommand} /> },
              {
                value: 'manual',
                label: 'Manual',
                content: (
                  <Steps>
                    <Step>Install the following dependencies:</Step>
                    <div style={{ marginTop: '1.5rem' }}>
                      <CommandBlock commands={installCommandsFor(deps)} />
                    </div>
                    <Step>Copy and paste the following code into your project.</Step>
                    <CodeBlock code={source.code} html={source.html} title={`app/ui/${doc.slug}.tsx`} />
                    <Step>Update the import paths to match your project setup.</Step>
                  </Steps>
                ),
              },
            ]}
          />

          <H2>Usage</H2>
          <CodeBlock code={usage.imports.code} html={usage.imports.html} />
          <CodeBlock code={usage.code.code} html={usage.code.html} />

          {(doc.notes ?? []).map((note, index) => {
            let noteCode = notes[index]
            return (
              <>
                <H2>{note.title}</H2>
                <P>{note.body}</P>
                {noteCode ? <CodeBlock code={noteCode.code} html={noteCode.html} /> : null}
              </>
            )
          })}

          {restDocs.length ? <H2>Examples</H2> : null}
          {restDocs.map((exampleDoc, index) => (
            <>
              <H3>{exampleDoc.title ?? exampleDoc.name}</H3>
              {exampleDoc.description ? <P>{exampleDoc.description}</P> : null}
              <ExamplePreview example={rest[index]!} />
            </>
          ))}

          {doc.api?.length ? <H2>API Reference</H2> : null}
          {(doc.api ?? []).map((api) => (
            <>
              <H3>{api.name}</H3>
              {api.description ? <P>{api.description}</P> : null}
              {api.props.length ? (
                <Table
                  head={['Prop', 'Type', 'Default']}
                  rows={api.props.map((prop) => [
                    `\`${prop.name}\``,
                    <code mix={typeStyles}>{prop.type}</code>,
                    prop.default ? `\`${prop.default}\`` : '-',
                  ])}
                />
              ) : null}
            </>
          ))}
        </DocsLayout>
      </Document>
    )
  }
}

const typeStyles = css({
  fontFamily: 'var(--font-mono)',
  fontSize: '0.8rem',
  whiteSpace: 'normal',
  color: 'var(--muted-foreground)',
})

/** The page as Markdown for "Copy Page" (what an LLM needs: install, usage, examples, API). */
function componentMarkdown({ doc, examples, origin, usage }: ComponentPageProps): string {
  let lines = [
    `# ${doc.title}`,
    '',
    doc.description,
    '',
    '## Installation',
    '',
    '```bash',
    `npx shadcn@latest add ${origin}${routes.registry.item.href({ name: doc.slug })}`,
    '```',
    '',
    '## Usage',
    '',
    '```tsx',
    usage.imports.code,
    '```',
    '',
    '```tsx',
    usage.code.code,
    '```',
  ]
  for (let note of doc.notes ?? []) {
    lines.push('', `## ${note.title}`, '', note.body)
    if (note.code) lines.push('', '```tsx', note.code, '```')
  }
  doc.examples.forEach((exampleDoc, index) => {
    lines.push('', `## ${exampleDoc.title ?? 'Example'}`, '')
    if (exampleDoc.description) lines.push(exampleDoc.description, '')
    lines.push('```tsx', examples[index]!.source.trimEnd(), '```')
  })
  if (doc.api?.length) {
    lines.push('', '## API Reference')
    for (let api of doc.api) {
      lines.push('', `### ${api.name}`, '')
      if (api.description) lines.push(api.description, '')
      lines.push('| Prop | Type | Default |', '| --- | --- | --- |')
      for (let prop of api.props) lines.push(`| \`${prop.name}\` | \`${prop.type}\` | ${prop.default ?? '-'} |`)
    }
  }
  return lines.join('\n')
}

// ---------------------------------------------------------------------------------------------
// /docs/components
// ---------------------------------------------------------------------------------------------

const gridStyles = css({
  display: 'grid',
  gap: '1rem',
  '@media (min-width: 40rem)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: '3rem' },
  '@media (min-width: 48rem)': { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' },
})

const linkStyles = css({
  fontSize: '1.125rem',
  lineHeight: 'calc(1.75 / 1.125)',
  fontWeight: 500,
  textUnderlineOffset: '4px',
  '&:hover': { textDecorationLine: 'underline' },
  '@media (min-width: 48rem)': { fontSize: '1rem', lineHeight: 1.5 },
})

export function ComponentsIndexPage(handle: Handle<ChromeProps & { url: string }>) {
  return () => {
    let links: NavLink[] = handle.props.nav.components
    return (
      <Document title="Components" description="Here you can find all the components available in the library.">
        <DocsLayout
          {...handle.props}
          title="Components"
          description="Here you can find all the components available in the library. We are working on adding more components."
          toc={[]}
          markdown={['# Components', '', ...componentDocs.map((doc) => `- [${doc.title}](${routes.docs.components.show.href({ slug: doc.slug })}): ${doc.description}`)].join('\n')}
          sourcePath="app/actions/docs/components/content/index.ts"
          previous={handle.props.nav.sections[2]}
          next={links[0]}
        >
          <div mix={gridStyles}>
            {links.map((link) => (
              <a href={link.href} mix={linkStyles}>
                {link.title}
              </a>
            ))}
          </div>
        </DocsLayout>
      </Document>
    )
  }
}

// ---------------------------------------------------------------------------------------------
// 404
// ---------------------------------------------------------------------------------------------

export function ComponentNotFoundPage(handle: Handle<ChromeProps>) {
  return () => (
    <Document title="Not found">
      <DocsLayout
        {...handle.props}
        title="Component not found"
        description="This component does not exist (yet)."
        toc={[]}
        markdown=""
        url=""
        sourcePath="app/actions/docs/components/content/index.ts"
      >
        <P>{`Browse the [component list](${routes.docs.components.index.href()}) instead.`}</P>
      </DocsLayout>
    </Document>
  )
}
