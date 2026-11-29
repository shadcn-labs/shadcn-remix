/**
 * Content contract for one component documentation page. Mirrors the sections of a shadcn/ui
 * component page: preview, installation, usage, examples, and API reference.
 */
export interface ComponentDoc {
  /** URL slug and registry item name. Matches `app/ui/<slug>.tsx`. */
  slug: string
  title: string
  /** shadcn/ui's description for the component. */
  description: string
  /** npm packages the component imports besides `remix` (e.g. `@remix-run/ui`). */
  dependencies?: string[]
  /** Other registry items the component imports (e.g. `button`). */
  registryDependencies?: string[]
  /** The underlying Remix UI module, when it has published docs and an API reference. */
  remixUiPrimitive?: 'accordion' | 'menu' | 'tabs'
  usage: {
    /** Import statement(s), e.g. `import { Button } from '#app/ui/button.tsx'`. */
    imports: string
    /** Minimal JSX usage snippet. */
    code: string
  }
  /**
   * Example names under `app/actions/docs/components/public/examples/<name>.tsx`. The first
   * example is the hero preview at the top of the page; the rest render under "Examples".
   */
  examples: ComponentExampleDoc[]
  /** Extra prose sections rendered between Usage and Examples (e.g. "Composition"). */
  notes?: Array<{ title: string; body: string; code?: string }>
  api?: ComponentApiDoc[]
}

export interface ComponentExampleDoc {
  name: string
  /** Heading for the example section. Omit for the hero example. */
  title?: string
  description?: string
}

export interface ComponentApiDoc {
  /** Exported component or function name. */
  name: string
  description?: string
  props: Array<{ name: string; type: string; default?: string; description?: string }>
}
