import * as fs from 'node:fs/promises'
import { clientEntry, type EntryComponent } from 'remix/component'

const examplesDir = new URL('./public/examples/', import.meta.url)
const EXAMPLE_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const isProduction = process.env.NODE_ENV === 'production'

export interface LoadedExample {
  name: string
  /** The example component, registered as a client entry so the preview hydrates on its own. */
  Component: EntryComponent
  /** The example's source file, shown in the Code tab. */
  source: string
}

let cache = new Map<string, Promise<LoadedExample | undefined>>()

/**
 * Loads `public/examples/<name>.tsx`, whose component export is the PascalCase of the file
 * name (`button-demo.tsx` → `ButtonDemo`). Example modules stay plain components; the docs
 * mark them as client entries here so the displayed source has no hydration boilerplate.
 * Resolves `undefined` when no such example exists; a broken example module still throws.
 */
export function loadExample(name: string): Promise<LoadedExample | undefined> {
  let cached = cache.get(name)
  if (cached) return cached

  let loaded = importExample(name)
  if (isProduction) cache.set(name, loaded)
  return loaded
}

async function importExample(name: string): Promise<LoadedExample | undefined> {
  if (!EXAMPLE_NAME.test(name)) return undefined

  let url = new URL(`${name}.tsx`, examplesDir)
  let source = await fs.readFile(url, 'utf8').catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return undefined
    throw error
  })
  if (source === undefined) return undefined

  let exportName = name.replace(/(^|-)([a-z0-9])/g, (_, _dash, char: string) => char.toUpperCase())
  // Docs content selects the example module at runtime, so it cannot be a static import.
  let mod = await import(url.href)
  // Examples named after a component they render (`field-group`) export `FieldGroupExample`.
  if (typeof mod[exportName] !== 'function') exportName = `${exportName}Example`
  let Component = mod[exportName]
  if (typeof Component !== 'function') {
    throw new Error(`Example ${url.pathname} must export a component named ${exportName}`)
  }

  return { name, Component: clientEntry(`${url.href}#${exportName}`, Component), source }
}
