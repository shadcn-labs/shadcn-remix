/**
 * One component documentation page, read from `content/<slug>.md`: the frontmatter holds this
 * metadata and the body holds the page (preview, installation, usage, examples) as Markdown.
 */
export interface ComponentDoc {
  /** URL slug and registry item name: the file name, matching `app/ui/<slug>.tsx`. */
  slug: string
  title: string
  /** shadcn/ui's description for the component. */
  description: string
  /** npm packages the component imports besides `remix` (e.g. `@remix-run/ui`). */
  dependencies?: string[]
  /** Other registry items the component imports (e.g. `button`). */
  registryDependencies?: string[]
  /** The underlying Remix UI module, when it has published docs and an API reference. */
  remixUiPrimitive?: RemixUiPrimitive
  /** Rendered by the `::api-reference` directive. */
  api?: ComponentApiDoc[]
  /** Markdown after the frontmatter. */
  body: string
}

export const REMIX_UI_PRIMITIVES = ['accordion', 'menu', 'tabs'] as const
export type RemixUiPrimitive = (typeof REMIX_UI_PRIMITIVES)[number]

export interface ComponentApiDoc {
  /** Exported component or function name. */
  name: string
  description?: string
  props: ComponentPropDoc[]
}

export interface ComponentPropDoc {
  name: string
  type: string
  default?: string
  description?: string
}
