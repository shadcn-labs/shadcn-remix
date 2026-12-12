import { createController } from 'remix/router'

import { assets } from '../assets.ts'
import { routes } from '../routes.ts'
import { loadExample } from './docs/components/examples.ts'
import { allDocsMarkdown, docsMarkdown } from './docs/markdown.ts'
import { githubStargazers, githubStars, siteNav } from './docs/navigation.ts'
import { Document, SITE_DESCRIPTION, SITE_NAME } from './document.tsx'
import { HomePage } from './home-page.tsx'
import { llmsTxt, robotsTxt, sitemapXml } from './llms.ts'
import { renderOgImage } from './og/image.ts'
import { SponsorsPage } from './sponsors-page.tsx'
import { forwardSubscribe } from './subscribe.ts'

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
        <HomePage pathname={context.url.pathname} nav={siteNav} stars={githubStars()} origin={context.url.origin} />,
      )
    },
    subscribe(context) {
      return forwardSubscribe(context.request)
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
      let docs = await allDocsMarkdown(context.url.origin)
      return text(docs.join('\n\n'))
    },
    robots(context) {
      return text(robotsTxt(context.url.origin))
    },
    async og(context) {
      let { searchParams } = context.url
      let title = (searchParams.get('title') || SITE_NAME).slice(0, 120)
      let description = (searchParams.get('description') || SITE_DESCRIPTION).slice(0, 300)
      return new Response(await renderOgImage(title, description), {
        headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400, immutable' },
      })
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
