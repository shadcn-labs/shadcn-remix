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
  },
})
