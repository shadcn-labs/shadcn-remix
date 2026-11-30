import { routes } from '../routes.ts'
import { LINK } from '../ui/site/constants.ts'
import { componentDocs } from './docs/components/content/index.ts'
import { markdownHref } from './docs/markdown.ts'
import { docsOrder, siteNav } from './docs/navigation.ts'
import { SITE_DESCRIPTION, SITE_NAME } from './document.tsx'

const SECTION_DESCRIPTIONS: Record<string, string> = {
  [routes.docs.index.href()]: 'What shadcn-remix is and how it maps shadcn/ui to Remix 3.',
  [routes.docs.installation.href()]: 'Set up shadcn-remix in a Remix 3 app.',
  [routes.docs.theming.href()]: 'CSS variables, dark mode, radius, and the css() mixin.',
  [routes.docs.registry.href()]: 'How the registry is structured and consumed with the shadcn CLI.',
  [routes.docs.mcp.href()]: 'Install components with an AI coding agent via the shadcn MCP server.',
  [routes.docs.changelog.href()]: 'Notable changes to the registry and docs.',
  [routes.docs.components.index.href()]: 'Every component in the registry.',
}

/** `/llms.txt` (https://llmstxt.org): the docs index with links to the markdown mirrors. */
export function llmsTxt(origin: string): string {
  let link = (title: string, href: string, description?: string) =>
    `- [${title}](${origin}${markdownHref(href)})${description ? `: ${description}` : ''}`

  return `# ${SITE_NAME}

> ${SITE_DESCRIPTION} Use this index to discover the documentation pages, their markdown mirrors, and the registry before browsing.

## Get Started

${docsOrder.slice(0, docsOrder.length - siteNav.components.length).map((page) => link(page.title, page.href, SECTION_DESCRIPTIONS[page.href])).join('\n')}

## Components

${componentDocs.map((doc) => link(doc.title, routes.docs.components.show.href({ slug: doc.slug }), doc.description)).join('\n')}

## Machine-readable Resources

- [Full documentation](${origin}${routes.llmsFull.href()})
- [Registry index](${origin}${routes.registry.index.href()})
- [Sitemap](${origin}${routes.sitemap.href()})
- [shadcn MCP server documentation](${LINK.SHADCN_MCP_DOCS})
`
}

export function robotsTxt(origin: string): string {
  return ['User-agent: *', 'Allow: /', 'Content-Signal: ai-train=yes, search=yes, ai-input=yes', '', `Sitemap: ${origin}${routes.sitemap.href()}`, ''].join('\n')
}

export function sitemapXml(origin: string): string {
  let entries: Array<{ href: string; priority: number; changefreq: 'weekly' | 'monthly' }> = [
    { href: routes.home.href(), priority: 1, changefreq: 'monthly' },
    { href: routes.create.href(), priority: 0.7, changefreq: 'monthly' },
    { href: routes.sponsors.href(), priority: 0.5, changefreq: 'monthly' },
    ...docsOrder.map((link) => ({
      href: link.href,
      priority: link.href === routes.docs.index.href() ? 0.9 : 0.8,
      changefreq: 'weekly' as const,
    })),
  ]
  let urls = entries.map(
    ({ href, priority, changefreq }) =>
      `  <url>\n    <loc>${origin}${href}</loc>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`,
  )
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}
