import type { SiteNav } from '../../ui/site/constants.ts'
import { DocsLayout } from '../../ui/site/docs-layout.tsx'
import { Document } from '../document.tsx'
import { docPageMarkdown, readFeatures, renderDocPage, type DocPage } from './content.tsx'
import type { DocsNeighbours } from './navigation.ts'
import { readDocFile, readString } from './source.ts'

export interface DocsPageContext {
  pathname: string
  url: string
  origin: string
  nav: SiteNav
  stars?: number
  neighbours: DocsNeighbours
}

/** Docs pages outside the component catalog, in sidebar order: `content/<section>.md`. */
export type DocsSection = 'introduction' | 'installation' | 'theming' | 'registry' | 'mcp' | 'changelog'

const contentDir = new URL('./content/', import.meta.url)

async function loadSection(section: DocsSection): Promise<DocPage> {
  let { path, attributes, body } = await readDocFile(new URL(`${section}.md`, contentDir))
  return {
    path,
    title: readString(attributes.title, `${path}: title`),
    description: readString(attributes.description, `${path}: description`),
    features: attributes.features === undefined ? undefined : readFeatures(attributes.features, `${path}: features`),
    body,
  }
}

/** A docs section page as markdown, for the `.md` mirrors and `/llms-full.txt`. */
export async function docsSectionMarkdown(section: DocsSection, origin: string): Promise<string> {
  return docPageMarkdown(await loadSection(section), origin)
}

/** Builds a docs section page (Introduction, Installation, …) from its markdown. */
export async function docsPage(section: DocsSection, context: DocsPageContext) {
  let page = await loadSection(section)
  let [{ body, toc }, markdown] = await Promise.all([
    renderDocPage(page, context.origin),
    docPageMarkdown(page, context.origin),
  ])

  return (
    <Document title={section === 'introduction' ? undefined : page.title} description={page.description}>
      <DocsLayout
        pathname={context.pathname}
        nav={context.nav}
        stars={context.stars}
        url={context.url}
        title={page.title}
        description={page.description}
        toc={toc}
        markdown={markdown}
        sourcePath={page.path}
        previous={context.neighbours.previous}
        next={context.neighbours.next}
      >
        {body}
      </DocsLayout>
    </Document>
  )
}
