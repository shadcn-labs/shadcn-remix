import { createController } from 'remix/router'

import { assets } from '../assets.ts'
import { routes } from '../routes.ts'
import { CreatePage } from './create-page.tsx'
import { loadExample } from './docs/components/examples.ts'
import { allDocsMarkdown, docsMarkdown } from './docs/markdown.ts'
import { githubStargazers, githubStars, siteNav } from './docs/navigation.ts'
import { Document } from './document.tsx'
import { HomePage } from './home-page.tsx'
import { llmsTxt, robotsTxt, sitemapXml } from './llms.ts'
import { SponsorsPage } from './sponsors-page.tsx'

function text(body: string, contentType = 'text/plain') {
  return new Response(body, {
    headers: { 'Content-Type': `${contentType}; charset=utf-8`, 'Cache-Control': 'public, max-age=3600' },
  })
}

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
    create(context) {
      return context.render(
        <CreatePage pathname={context.url.pathname} nav={siteNav} stars={githubStars()} />,
      )
    },
    async sponsors(context) {
      return context.render(
        <SponsorsPage
          pathname={context.url.pathname}
          nav={siteNav}
          stars={githubStars()}
          stargazers={await githubStargazers()}
        />,
      )
    },
    llms(context) {
      return text(llmsTxt(context.url.origin))
    },
    async llmsFull(context) {
      return text((await allDocsMarkdown(context.url.origin)).join('\n\n'))
    },
    robots(context) {
      return text(robotsTxt(context.url.origin))
    },
    sitemap(context) {
      return text(sitemapXml(context.url.origin), 'application/xml')
    },
    async docsMarkdown(context) {
      let { path } = context.params
      let markdown = await docsMarkdown(path ? `/docs/${path}` : '/docs', context.url.origin)
      if (markdown === undefined) return new Response('Not Found', { status: 404 })
      return text(markdown, 'text/markdown')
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
