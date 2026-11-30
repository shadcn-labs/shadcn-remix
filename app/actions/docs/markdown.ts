import { routes } from '../../routes.ts'
import { loadComponentDoc } from './components/content/index.ts'
import { componentMarkdown, componentsIndexMarkdown } from './components/pages.tsx'
import { docsOrder } from './navigation.ts'
import { docsSectionMarkdown, type DocsSection } from './pages.tsx'

const SECTION_HREFS: Record<string, DocsSection> = {
  [routes.docs.index.href()]: 'introduction',
  [routes.docs.installation.href()]: 'installation',
  [routes.docs.theming.href()]: 'theming',
  [routes.docs.registry.href()]: 'registry',
  [routes.docs.mcp.href()]: 'mcp',
  [routes.docs.changelog.href()]: 'changelog',
}

/** The markdown of the docs page at `href` (`/docs/installation`), or `undefined` if there is none. */
export async function docsMarkdown(href: string, origin: string): Promise<string | undefined> {
  let section = Object.hasOwn(SECTION_HREFS, href) ? SECTION_HREFS[href] : undefined
  if (section) return docsSectionMarkdown(section, origin)
  let componentsHref = routes.docs.components.index.href()
  if (href === componentsHref) return componentsIndexMarkdown()

  let doc = href.startsWith(`${componentsHref}/`)
    ? await loadComponentDoc(href.slice(componentsHref.length + 1))
    : undefined
  return doc && componentMarkdown(doc, origin)
}

/** Every docs page as markdown, in reading order. */
export async function allDocsMarkdown(origin: string): Promise<string[]> {
  let pages = await Promise.all(docsOrder.map((link) => docsMarkdown(link.href, origin)))
  return pages.filter((page): page is string => page !== undefined)
}

/** `/docs/installation` → `/docs/installation.md` (`/docs` → `/docs.md`). */
export function markdownHref(href: string): string {
  let path = href.replace(/^\/docs\/?/, '')
  return routes.docsMarkdown.href(path ? { path } : {})
}
