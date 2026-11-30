import * as fs from 'node:fs/promises'

import {
  readArray,
  readDocFile,
  readOptionalString,
  readOptionalStringArray,
  readRecord,
  readString,
  type DocFile,
} from '../../source.ts'
import { REMIX_UI_PRIMITIVES, type ComponentApiDoc, type ComponentDoc, type RemixUiPrimitive } from '../catalog.ts'

const contentDir = new URL('./', import.meta.url)
const isProduction = process.env.NODE_ENV === 'production'

function docUrl(slug: string): URL {
  return new URL(`${slug}.md`, contentDir)
}

const entries = await fs.readdir(contentDir)
const files = entries.filter((name) => name.endsWith('.md'))
const docs = await Promise.all(files.map(async (name) => toComponentDoc(await readDocFile(new URL(name, contentDir)))))

/** Every documented component (`content/<slug>.md`), alphabetical: the order of the docs sidebar. */
export const componentDocs: ComponentDoc[] = docs.toSorted((a, b) => a.title.localeCompare(b.title, 'en'))

export function findComponentDoc(slug: string): ComponentDoc | undefined {
  return componentDocs.find((doc) => doc.slug === slug)
}

/**
 * The component doc for a page render. Development re-reads the file so content edits show
 * without a restart; the slug must still be one `componentDocs` knows.
 */
export async function loadComponentDoc(slug: string): Promise<ComponentDoc | undefined> {
  let doc = findComponentDoc(slug)
  if (!doc || isProduction) return doc
  return toComponentDoc(await readDocFile(docUrl(slug)))
}

function toComponentDoc({ path, attributes, body }: DocFile): ComponentDoc {
  let slug = path.replace(/^.*\//, '').replace(/\.md$/, '')
  let primitive = readOptionalString(attributes.remixUiPrimitive, `${path}: remixUiPrimitive`)
  if (primitive !== undefined && !REMIX_UI_PRIMITIVES.includes(primitive as RemixUiPrimitive)) {
    throw new Error(`${path}: remixUiPrimitive must be one of ${REMIX_UI_PRIMITIVES.join(', ')}`)
  }
  return {
    slug,
    title: readString(attributes.title, `${path}: title`),
    description: readString(attributes.description, `${path}: description`),
    dependencies: readOptionalStringArray(attributes.dependencies, `${path}: dependencies`),
    registryDependencies: readOptionalStringArray(attributes.registryDependencies, `${path}: registryDependencies`),
    remixUiPrimitive: primitive as RemixUiPrimitive | undefined,
    api: attributes.api === undefined ? undefined : readApi(attributes.api, `${path}: api`),
    body,
  }
}

function readApi(value: unknown, where: string): ComponentApiDoc[] {
  return readArray(value, where).map((item, index) => {
    let at = `${where}[${index}]`
    let api = readRecord(item, at)
    return {
      name: readString(api.name, `${at}.name`),
      description: readOptionalString(api.description, `${at}.description`),
      props: readArray(api.props, `${at}.props`).map((propItem, propIndex) => {
        let propAt = `${at}.props[${propIndex}]`
        let prop = readRecord(propItem, propAt)
        return {
          name: readString(prop.name, `${propAt}.name`),
          type: readString(prop.type, `${propAt}.type`),
          default: readOptionalString(prop.default, `${propAt}.default`),
          description: readOptionalString(prop.description, `${propAt}.description`),
        }
      }),
    }
  })
}
