import { get, post, route } from 'remix/routes'

export const routes = route({
  assets: get('/assets/*path'),
  home: '/',
  sponsors: '/sponsors',
  /** Same-origin proxy to the central Shadcn Weekly subscribe API. */
  subscribe: post('/api/subscribe'),
  /** One example rendered alone, like ui.shadcn.com/view/new-york-v4/<name>. */
  view: get('/view/:name'),
  /** Index of the docs for LLMs (https://llmstxt.org). */
  llms: get('/llms.txt'),
  /** Every docs page as markdown, in reading order. */
  llmsFull: get('/llms-full.txt'),
  robots: get('/robots.txt'),
  sitemap: get('/sitemap.xml'),
  /** Open Graph image for a page: `/og?title=…&description=…`. */
  og: get('/og'),
  /** Markdown mirror of a docs page: `/docs.md`, `/docs/installation.md`, `/docs/components/button.md`. */
  docsMarkdown: get('/docs(/*path).md'),
  docs: route('docs', {
    index: '/',
    installation: '/installation',
    theming: '/theming',
    registry: '/registry',
    mcp: '/mcp',
    changelog: '/changelog',
    components: route('components', {
      index: '/',
      show: '/:slug',
    }),
  }),
  registry: route('r', {
    index: get('/registry.json'),
    item: get('/:name.json'),
  }),
})
