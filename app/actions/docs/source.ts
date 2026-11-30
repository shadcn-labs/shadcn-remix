import * as fs from 'node:fs/promises'

import matter from 'gray-matter'
import type { Root } from 'mdast'
import remarkDirective from 'remark-directive'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import { unified } from 'unified'
import { visit } from 'unist-util-visit'

// Docs pages are Markdown files with YAML frontmatter, parsed like the Remix docs site
// (gray-matter, then remark-parse + remark-gfm + remark-directive).

/** Stands for the request origin in docs markdown, e.g. `{{origin}}/r/button.json`. */
export const ORIGIN_PLACEHOLDER = '{{origin}}'

export interface DocFile {
  /** Repository path below `apps/web/`, for error messages and "Edit this page". */
  path: string
  attributes: Record<string, unknown>
  /** Markdown after the frontmatter. */
  body: string
}

const appDir = new URL('../../../', import.meta.url)
const isProduction = process.env.NODE_ENV === 'production'
const cache = new Map<string, Promise<DocFile>>()
const parser = unified().use(remarkParse).use(remarkGfm).use(remarkDirective)

/** Reads and splits a docs markdown file. Cached in production; re-read on every call otherwise. */
export function readDocFile(url: URL): Promise<DocFile> {
  let cached = cache.get(url.href)
  if (cached) return cached

  let file = loadDocFile(url)
  if (isProduction) cache.set(url.href, file)
  return file
}

async function loadDocFile(url: URL): Promise<DocFile> {
  let text = await fs.readFile(url, 'utf-8')
  return parseDocFile(text, url.href.slice(appDir.href.length))
}

function parseDocFile(text: string, path: string): DocFile {
  let { data, content } = matter(text)
  return { path, attributes: data, body: content }
}

/**
 * Parses a markdown body into mdast with the request origin substituted. Returns the substituted
 * source too: the clean-markdown export slices it by node position.
 */
export function parseMarkdown(body: string, origin: string): { root: Root; source: string } {
  let source = body.replaceAll(ORIGIN_PLACEHOLDER, origin).replaceAll(/\r\n?/g, '\n')
  let root = parser.runSync(parser.parse(source)) as Root

  // Only block directives are components; keep accidental `:name` text (as in `a:b`) literal.
  visit(root, 'textDirective', (node, index, parent) => {
    if (parent === undefined || index === undefined) return
    let start = node.position?.start.offset
    let end = node.position?.end.offset
    parent.children[index] = {
      type: 'text',
      value: start === undefined || end === undefined ? `:${node.name}` : source.slice(start, end),
    }
  })

  return { root, source }
}

// --- Frontmatter validation ---------------------------------------------------------------------

export function readString(value: unknown, where: string): string {
  if (typeof value !== 'string' || value === '') throw new Error(`${where} must be a non-empty string`)
  return value
}

export function readOptionalString(value: unknown, where: string): string | undefined {
  return value === undefined ? undefined : readString(value, where)
}

export function readOptionalStringArray(value: unknown, where: string): string[] | undefined {
  if (value === undefined) return undefined
  return readArray(value, where).map((item, index) => readString(item, `${where}[${index}]`))
}

export function readArray(value: unknown, where: string): unknown[] {
  if (!Array.isArray(value)) throw new TypeError(`${where} must be a list`)
  return value
}

export function readRecord(value: unknown, where: string): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new Error(`${where} must be a map`)
  return value as Record<string, unknown>
}
