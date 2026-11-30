import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { once } from 'node:events'
import { access, mkdtemp, readFile, rm } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const cli = fileURLToPath(new URL('../bin.mjs', import.meta.url))
const webUi = new URL('../../../apps/web/app/ui/', import.meta.url)

async function fixture(t, invalidLabel = false) {
  const directory = await mkdtemp(join(tmpdir(), 'shadcn-remix-cli-'))
  t.after(() => rm(directory, { recursive: true, force: true }))
  const server = createServer(async (request, response) => {
    const name = /^\/r\/(globals|button|input|label|card)\.json$/.exec(request.url)?.[1]
    if (!name) return response.writeHead(404).end()

    const filename = name === 'globals' ? 'globals.css' : `${name}.tsx`
    const content = await readFile(new URL(filename, webUi), 'utf8')
    const target = invalidLabel && name === 'label' ? 'app/ui/button.tsx' : `app/ui/${filename}`
    response.writeHead(200, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify({ name, files: [{ target, content }] }))
  }).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())))
  const registry = `http://127.0.0.1:${server.address().port}/r/`
  return {
    directory,
    registry,
    create: (...args) => run(process.execPath, [cli, 'create', ...args, '--registry', registry, '--no-install'], { cwd: directory }),
  }
}

test('create applies the preset and preserves an existing project', async (t) => {
  const { directory, registry, create } = await fixture(t)
  await create('demo', '--preset', 'blue', '--radius', 'lg', '--font', 'mono')
  const project = join(directory, 'demo')
  const read = (file) => readFile(join(project, file), 'utf8')
  const theme = await read('app/ui/theme.css')
  assert.match(theme, /--radius: 1rem/)
  assert.match(theme, /--font-sans: var\(--font-mono\)/)
  assert.match(theme, /--primary: oklch\(0\.47 0\.19 260\)/)
  assert.match(theme, /\.dark \{[^}]*--primary: oklch\(0\.78 0\.12 255\)/)
  assert.equal(await read('app/ui/button.tsx'), await readFile(new URL('button.tsx', webUi), 'utf8'))
  const manifest = JSON.parse(await read('package.json'))
  assert.deepEqual(Object.keys(manifest.dependencies).sort(), ['@remix-run/ui', 'remix'])
  const config = JSON.parse(await read('components.json'))
  assert.equal(config.registries['@shadcn-remix'], `${registry}{name}.json`)
  await assert.rejects(create('demo', '--preset', 'green'), /Destination already exists/)
  assert.equal(await read('app/ui/theme.css'), theme)
})

test('create refuses a registry response that targets the wrong starter file', async (t) => {
  const { directory, create } = await fixture(t, true)
  await assert.rejects(create('demo'), /label\.json must contain exactly one file targeting "app\/ui\/label\.tsx"/)
  await assert.rejects(access(join(directory, 'demo')), { code: 'ENOENT' })
})
