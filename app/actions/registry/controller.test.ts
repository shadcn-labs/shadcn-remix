import * as fs from 'node:fs/promises'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { router } from '../../router.ts'
import { routes } from '../../routes.ts'
import { componentDocs } from '../docs/components/content/index.ts'

const origin = 'http://localhost'

async function getJson(href: string) {
  let response = await router.fetch(new URL(href, origin))
  return { status: response.status, body: await response.json() }
}

describe('registry controller', () => {
  it('lists the support items and every documented component', async () => {
    let { status, body } = await getJson(routes.registry.index.href())

    assert.equal(status, 200)
    let names = body.items.map((item: { name: string }) => item.name)
    assert.deepEqual(names, ['globals', 'icons', ...componentDocs.map((doc) => doc.slug)])
    assert.ok(
      body.items.every((item: { files: { content?: string }[] }) =>
        item.files.every((file) => file.content === undefined),
      ),
    )
  })

  it('serves a component with its source, target path, and absolute registry dependencies', async () => {
    let { status, body } = await getJson(routes.registry.item.href({ name: 'button' }))

    assert.equal(status, 200)
    assert.equal(body.files[0].target, 'app/ui/button.tsx')
    assert.equal(body.files[0].content, await fs.readFile('app/ui/button.tsx', 'utf-8'))
    assert.ok(body.registryDependencies.includes(`${origin}/r/globals.json`))
  })

  it('returns 404 for unknown items, including prototype keys', async () => {
    for (let name of ['nope', 'constructor', 'toString']) {
      let { status } = await getJson(routes.registry.item.href({ name }))
      assert.equal(status, 404, name)
    }
  })
})
