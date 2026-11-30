import { createHighlighter, type BundledLanguage } from 'shiki'

/** `text` is shiki's built-in plain language: no grammar, no token colors. */
export type CodeLanguage = Extract<BundledLanguage, 'tsx' | 'ts' | 'bash' | 'css' | 'json'> | 'text'

export interface HighlightOptions {
  /** Render a line-number gutter (component and example sources). */
  lineNumbers?: boolean
}

// One highlighter per process; creating it loads grammars and themes.
const highlighter = createHighlighter({
  themes: ['github-light', 'github-dark'],
  langs: ['tsx', 'ts', 'bash', 'css', 'json'],
})

const isProduction = process.env.NODE_ENV === 'production'
const cache = new Map<string, Promise<string>>()

/**
 * Highlights code into `<pre><code><span data-line>…` HTML, the markup rehype-pretty-code emits on
 * the shadcn docs. Token colors are `--shiki-light` / `--shiki-dark` custom properties (no inline
 * color); `app/ui/site/site.css` picks the palette with the `.dark` class.
 */
export function highlight(
  code: string,
  lang: CodeLanguage,
  { lineNumbers = false }: HighlightOptions = {},
): Promise<string> {
  let key = `${lang}:${lineNumbers}:${code}`
  let cached = cache.get(key)
  if (cached) return cached

  let html = renderHtml(code, lang, lineNumbers)
  if (isProduction) cache.set(key, html)
  return html
}

async function renderHtml(code: string, lang: CodeLanguage, lineNumbers: boolean): Promise<string> {
  let instance = await highlighter
  return instance.codeToHtml(code.trimEnd(), {
    lang,
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
    transformers: [
      {
        pre(node) {
          delete node.properties.tabindex
        },
        code(node) {
          if (lineNumbers) node.properties['data-line-numbers'] = ''
        },
        line(node) {
          node.properties['data-line'] = ''
        },
      },
    ],
  })
}
