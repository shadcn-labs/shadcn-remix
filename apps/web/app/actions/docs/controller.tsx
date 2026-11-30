import { createController } from 'remix/router'

import { routes } from '../../routes.ts'
import { docsNeighbours, githubStars, siteNav } from './navigation.ts'
import { docsPage, type DocsPageContext } from './pages.tsx'

function pageContext(url: URL): DocsPageContext {
  return {
    pathname: url.pathname,
    url: url.href,
    origin: url.origin,
    nav: siteNav,
    stars: githubStars(),
    neighbours: docsNeighbours(url.pathname),
  }
}

export default createController(routes.docs, {
  actions: {
    async index(context) {
      return context.render(await docsPage('introduction', pageContext(context.url)))
    },
    async installation(context) {
      return context.render(await docsPage('installation', pageContext(context.url)))
    },
    async theming(context) {
      return context.render(await docsPage('theming', pageContext(context.url)))
    },
    async registry(context) {
      return context.render(await docsPage('registry', pageContext(context.url)))
    },
    async mcp(context) {
      return context.render(await docsPage('mcp', pageContext(context.url)))
    },
    async changelog(context) {
      return context.render(await docsPage('changelog', pageContext(context.url)))
    },
  },
})
