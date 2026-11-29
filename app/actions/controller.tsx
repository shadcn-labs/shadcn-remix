import { createController } from 'remix/router'

import { assets } from '../assets.ts'
import { routes } from '../routes.ts'
import { loadExample } from './docs/components/examples.ts'
import { githubStars, siteNav } from './docs/navigation.ts'
import { Document } from './document.tsx'
import { HomePage } from './home-page.tsx'

export default createController(routes, {
  actions: {
    async assets(context) {
      return (await assets.fetch(context.request)) ?? new Response('Not Found', { status: 404 })
    },
    home(context) {
      return context.render(
        <HomePage
          pathname={context.url.pathname}
          nav={siteNav}
          stars={githubStars()}
          origin={context.url.origin}
        />,
      )
    },
    async view(context) {
      let example = await loadExample(context.params.name)
      if (!example) return new Response('Not Found', { status: 404 })
      let { Component } = example
      return context.render(
        <Document title={example.name}>
          <Component />
        </Document>,
      )
    },
  },
})
