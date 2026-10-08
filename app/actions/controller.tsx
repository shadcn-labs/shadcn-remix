import { createController } from 'remix/router'

import { assets } from '../assets.ts'
import { routes } from '../routes.ts'
import { loadExample } from './docs/components/examples.ts'
import { githubStars, siteNav } from './docs/navigation.ts'
import { Document } from './document.tsx'
import { HomePage } from './home-page.tsx'

/** Live examples in the home page showcase, in order. */
const SHOWCASE = [
  ['card-with-form', 'Card'],
  ['dialog-demo', 'Dialog'],
  ['dropdown-menu-demo', 'Dropdown Menu'],
  ['select-demo', 'Select'],
  ['combobox-demo', 'Combobox'],
  ['tabs-demo', 'Tabs'],
  ['accordion-demo', 'Accordion'],
] as const

export default createController(routes, {
  actions: {
    async assets(context) {
      return (await assets.fetch(context.request)) ?? new Response('Not Found', { status: 404 })
    },
    async home(context) {
      let showcase = await Promise.all(
        SHOWCASE.map(async ([name, title]) => {
          let example = await loadExample(name)
          if (!example) throw new Error(`Home showcase references missing example ${name}`)
          return { ...example, title }
        }),
      )
      return context.render(
        <HomePage
          pathname={context.url.pathname}
          nav={siteNav}
          stars={githubStars()}
          origin={context.url.origin}
          showcase={showcase}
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
