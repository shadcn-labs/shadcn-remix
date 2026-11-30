import * as fs from 'node:fs/promises'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { router } from '../../router.ts'
import { routes } from '../../routes.ts'
import { markdownHref } from './markdown.ts'
import { docsOrder } from './navigation.ts'

const origin = 'http://localhost'

async function getText(href: string) {
  let response = await router.fetch(new URL(href, origin))
  return { status: response.status, text: await response.text() }
}

describe('docs markdown mirrors', () => {
  it('serve every docs page with directives resolved and the origin substituted', async () => {
    for (let link of docsOrder) {
      let { status, text } = await getText(markdownHref(link.href))
      assert.equal(status, 200, link.href)
      assert.ok(text.startsWith(`# ${link.title}\n`), link.href)
      assert.ok(!/^\s*::/m.test(text), `${link.href} has an unresolved directive`)
      assert.ok(!text.includes('{{origin}}'), `${link.href} has an unresolved origin`)
    }
  })

  it('inline example sources, the install command, and the API tables', async () => {
    let { text } = await getText(routes.docsMarkdown.href({ path: 'components/button' }))
    let example = await fs.readFile('app/actions/docs/components/public/examples/button-size.tsx', 'utf-8')

    assert.ok(text.includes(`\`\`\`tsx\n${example.trimEnd()}\n\`\`\``))
    assert.ok(text.includes(`npx shadcn@latest add ${origin}/r/button.json`))
    assert.ok(text.includes('| `variant` | `"default" \\| "destructive"'))
  })

  it('return 404 for unknown pages', async () => {
    let { status } = await getText(routes.docsMarkdown.href({ path: 'components/nope' }))
    assert.equal(status, 404)
  })
})
