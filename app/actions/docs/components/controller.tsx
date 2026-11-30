import { createController } from 'remix/router'

import { routes } from '../../../routes.ts'
import { docPageMarkdown, renderDocPage } from '../content.tsx'
import { docsNeighbours, githubStars, siteNav } from '../navigation.ts'
import { loadComponentDoc } from './content/index.ts'
import { ComponentNotFoundPage, ComponentPage, ComponentsIndexPage, componentPage } from './pages.tsx'

export default createController(routes.docs.components, {
  actions: {
    index(context) {
      return context.render(
        <ComponentsIndexPage
          pathname={context.url.pathname}
          nav={siteNav}
          stars={githubStars()}
          url={context.url.href}
        />,
      )
    },
    async show(context) {
      let doc = await loadComponentDoc(context.params.slug)
      if (!doc) {
        return context.render(
          <ComponentNotFoundPage pathname={context.url.pathname} nav={siteNav} stars={githubStars()} />,
          { status: 404 },
        )
      }

      let page = componentPage(doc)
      let [{ body, toc }, markdown] = await Promise.all([
        renderDocPage(page, context.url.origin),
        docPageMarkdown(page, context.url.origin),
      ])

      return context.render(
        <ComponentPage
          pathname={context.url.pathname}
          url={context.url.href}
          nav={siteNav}
          stars={githubStars()}
          neighbours={docsNeighbours(context.url.pathname)}
          doc={doc}
          body={body}
          toc={toc}
          markdown={markdown}
        />,
      )
    },
  },
})
