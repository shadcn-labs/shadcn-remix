import * as fs from 'node:fs/promises'
import { createController } from 'remix/router'

import { routes } from '../../../routes.ts'
import { highlight } from '../highlight.ts'
import { docsNeighbours, githubStars, siteNav } from '../navigation.ts'
import { findComponentDoc } from './content/index.ts'
import { loadExample } from './examples.ts'
import { ComponentNotFoundPage, ComponentPage, ComponentsIndexPage, type HighlightedCode } from './pages.tsx'

const uiDir = new URL('../../../ui/', import.meta.url)
/** Lines of example source shown behind the "View Code" button. */
const PEEK_LINES = 6

async function code(source: string, lang: 'tsx' | 'ts' = 'tsx'): Promise<HighlightedCode> {
  return { code: source, html: await highlight(source, lang) }
}

export default createController(routes.docs.components, {
  actions: {
    index(context) {
      return context.render(
        <ComponentsIndexPage pathname={context.url.pathname} nav={siteNav} stars={githubStars()} url={context.url.href} />,
      )
    },
    async show(context) {
      let doc = findComponentDoc(context.params.slug)
      if (!doc) {
        return context.render(
          <ComponentNotFoundPage pathname={context.url.pathname} nav={siteNav} stars={githubStars()} />,
          { status: 404 },
        )
      }

      let [examples, source, imports, usage, notes] = await Promise.all([
        Promise.all(
          doc.examples.map(async ({ name }) => {
            let example = await loadExample(name)
            if (!example) throw new Error(`${doc.slug} docs reference missing example ${name}`)
            let peek = example.source.split('\n').slice(0, PEEK_LINES).join('\n')
            return { ...example, full: await code(example.source), peek: await code(peek) }
          }),
        ),
        fs.readFile(new URL(`${doc.slug}.tsx`, uiDir), 'utf8').then((text) => code(text)),
        code(doc.usage.imports),
        code(doc.usage.code),
        Promise.all((doc.notes ?? []).map((note) => (note.code ? code(note.code) : undefined))),
      ])

      return context.render(
        <ComponentPage
          pathname={context.url.pathname}
          url={context.url.href}
          origin={context.url.origin}
          nav={siteNav}
          stars={githubStars()}
          neighbours={docsNeighbours(context.url.pathname)}
          doc={doc}
          examples={examples}
          source={source}
          usage={{ imports, code: usage }}
          notes={notes}
        />,
      )
    },
  },
})
