import * as fs from 'node:fs/promises'
import { createController } from 'remix/router'

import { routes } from '../../routes.ts'
import type { ComponentDoc } from '../docs/components/catalog.ts'
import { componentDocs, findComponentDoc } from '../docs/components/content/index.ts'

const REGISTRY_NAME = 'shadcn-remix'
const uiDir = new URL('../../ui/', import.meta.url)

interface RegistryFile {
  path: string
  type: 'registry:file'
  target: string
  content?: string
}

interface RegistryItem {
  name: string
  type: 'registry:ui' | 'registry:style'
  title: string
  description: string
  dependencies?: string[]
  registryDependencies?: string[]
  files: RegistryFile[]
}

/** Registry items that are not component pages. Every component depends on `globals`. */
const SUPPORT_ITEMS: Record<string, RegistryItem> = {
  globals: {
    name: 'globals',
    type: 'registry:style',
    title: 'Globals',
    description: 'Theme tokens, Tailwind-equivalent preflight, and animation keyframes.',
    files: [uiFile('globals.css')],
  },
  icons: {
    name: 'icons',
    type: 'registry:ui',
    title: 'Icons',
    description: 'Lucide icons as Remix components, named like lucide-react.',
    dependencies: ['remix'],
    files: [uiFile('icons.tsx')],
  },
}

/**
 * shadcn registry (https://ui.shadcn.com/docs/registry) serving the copy-owned sources in
 * `app/ui/`. Files use `registry:file` with an explicit `target`, so the shadcn CLI writes them
 * to the same paths in a Remix app without needing Tailwind or a framework preset.
 */
export default createController(routes.registry, {
  actions: {
    index(context) {
      return Response.json({
        $schema: 'https://ui.shadcn.com/schema/registry.json',
        name: REGISTRY_NAME,
        homepage: new URL(routes.home.href(), context.url).href,
        items: [
          ...Object.values(SUPPORT_ITEMS),
          ...componentDocs.map((doc) => componentItem(doc, context.url)),
        ],
      })
    },
    async item(context) {
      let { name } = context.params
      let doc = findComponentDoc(name)
      let item = Object.hasOwn(SUPPORT_ITEMS, name)
        ? SUPPORT_ITEMS[name]
        : doc && componentItem(doc, context.url)
      if (!item) return Response.json({ error: `Unknown registry item: ${name}` }, { status: 404 })

      let files = await Promise.all(
        item.files.map(async (file) => ({
          ...file,
          content: await fs.readFile(new URL(file.path.replace(/^app\/ui\//, ''), uiDir), 'utf8'),
        })),
      )

      return Response.json({
        $schema: 'https://ui.shadcn.com/schema/registry-item.json',
        ...item,
        files,
      })
    },
  },
})

function uiFile(fileName: string): RegistryFile {
  let path = `app/ui/${fileName}`
  return { path, type: 'registry:file', target: path }
}

function componentItem(doc: ComponentDoc, origin: URL): RegistryItem {
  return {
    name: doc.slug,
    type: 'registry:ui',
    title: doc.title,
    description: doc.description,
    dependencies: ['remix', ...(doc.dependencies ?? [])],
    registryDependencies: ['globals', ...(doc.registryDependencies ?? [])].map(
      (name) => new URL(routes.registry.item.href({ name }), origin).href,
    ),
    files: [uiFile(`${doc.slug}.tsx`)],
  }
}
