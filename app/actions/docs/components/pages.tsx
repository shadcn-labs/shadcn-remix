import { css, type Handle, type RemixNode } from 'remix/component'

import { routes } from '../../../routes.ts'
import type { NavLink, SiteNav } from '../../../ui/site/constants.ts'
import { DocsLayout } from '../../../ui/site/docs-layout.tsx'
import type { TocItem } from '../../../ui/site/docs-toc.tsx'
import { P } from '../../../ui/site/prose.tsx'
import { Document } from '../../document.tsx'
import { docPageMarkdown, type DocPage } from '../content.tsx'
import { docsNeighbours, type DocsNeighbours } from '../navigation.ts'
import type { ComponentDoc } from './catalog.ts'
import { componentDocs } from './content/index.ts'

interface ChromeProps {
  pathname: string
  nav: SiteNav
  stars?: number
}

// ---------------------------------------------------------------------------------------------
// /docs/components/:slug
// ---------------------------------------------------------------------------------------------

/** A component doc as a renderable page: its markdown body with the component's metadata. */
export function componentPage(doc: ComponentDoc): DocPage {
  return {
    path: `app/actions/docs/components/content/${doc.slug}.md`,
    title: doc.title,
    description: doc.description,
    body: doc.body,
    component: doc,
  }
}

/** A component page as Markdown for "Copy Page", the `.md` mirror, and `/llms-full.txt`. */
export function componentMarkdown(doc: ComponentDoc, origin: string): Promise<string> {
  return docPageMarkdown(componentPage(doc), origin)
}

export interface ComponentPageProps extends ChromeProps {
  url: string
  neighbours: DocsNeighbours
  doc: ComponentDoc
  /** The rendered markdown body. */
  body: RemixNode[]
  toc: TocItem[]
  markdown: string
}

export function ComponentPage(handle: Handle<ComponentPageProps>) {
  return () => {
    let { doc, body, toc, markdown, neighbours } = handle.props
    let primitive = doc.remixUiPrimitive
    let primitiveDocs =
      primitive && `https://github.com/remix-run/remix/blob/main/packages/ui/src/${primitive}/README.md`

    return (
      <Document title={doc.title} description={doc.description}>
        <DocsLayout
          {...handle.props}
          title={doc.title}
          description={doc.description}
          links={
            primitiveDocs
              ? [
                  { title: 'Docs', href: primitiveDocs },
                  { title: 'API Reference', href: `${primitiveDocs}#remix-runui${primitive}` },
                ]
              : undefined
          }
          toc={toc}
          markdown={markdown}
          sourcePath={componentPage(doc).path}
          previous={neighbours.previous}
          next={neighbours.next}
        >
          {body}
        </DocsLayout>
      </Document>
    )
  }
}

export function componentsIndexMarkdown(): string {
  return [
    '# Components',
    '',
    ...componentDocs.map(
      (doc) => `- [${doc.title}](${routes.docs.components.show.href({ slug: doc.slug })}): ${doc.description}`,
    ),
  ].join('\n')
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
          markdown={componentsIndexMarkdown()}
          sourcePath="app/actions/docs/components/content/index.ts"
          previous={docsNeighbours(routes.docs.components.index.href()).previous}
          next={docsNeighbours(routes.docs.components.index.href()).next}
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
