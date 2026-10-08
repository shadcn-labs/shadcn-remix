import { css, type Handle, type RemixNode } from 'remix/component'

import { routes } from '../../routes.ts'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card.tsx'
import {
  BlocksIcon,
  ClipboardCopyIcon,
  Code2Icon,
  LayoutGridIcon,
  SunMoonIcon,
  ZapIcon,
} from '../../ui/icons.tsx'
import { CodeBlock } from '../../ui/site/code-block.tsx'
import type { SiteNav } from '../../ui/site/constants.ts'
import { CommandBlock, commandsFor, installCommandsFor } from '../../ui/site/docs-blocks.tsx'
import { DocsLayout } from '../../ui/site/docs-layout.tsx'
import type { TocItem } from '../../ui/site/docs-toc.tsx'
import { H2, InlineText, P, Step, Steps, Table, listStyles, slugify } from '../../ui/site/prose.tsx'
import { Document } from '../document.tsx'
import { highlight, type CodeLanguage } from './highlight.ts'
import type { DocsNeighbours } from './navigation.ts'

export interface DocsPageContext {
  pathname: string
  url: string
  origin: string
  nav: SiteNav
  stars?: number
  neighbours: DocsNeighbours
}

/** Prose blocks of a docs page; `code` blocks are highlighted before rendering. */
type Block =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; code: string; lang?: CodeLanguage; title?: string }
  | { type: 'command'; args: string }
  | { type: 'install'; packages: string }
  | { type: 'steps'; steps: Array<{ title: string; blocks: Block[] }> }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'features' }

interface PageContent {
  title: string
  description: string
  sourcePath: string
  blocks: Block[]
}

const FEATURES = [
  { Icon: ZapIcon, title: 'Zero Config', description: 'Works out of the box with sensible defaults. No build step, no Tailwind.' },
  { Icon: SunMoonIcon, title: 'Theme Aware', description: 'Built on the shadcn/ui CSS variables, with light and dark themes.' },
  { Icon: LayoutGridIcon, title: 'Composable', description: 'The same component composition and data attributes as shadcn/ui.' },
  { Icon: Code2Icon, title: 'TypeScript', description: 'Typed props for every component, down to each host element.' },
  { Icon: ClipboardCopyIcon, title: 'Copy & Paste', description: 'Own your code. Each component is a single file you copy into app/ui.' },
  { Icon: BlocksIcon, title: 'shadcn Compatible', description: 'Uses the shadcn registry format — add components with npx shadcn add.' },
]

const featureGrid = css({
  marginTop: '1rem',
  display: 'grid',
  gap: '1rem',
  '@media (min-width: 40rem)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
})

const featureCard = css({
  gap: '0.5rem !important',
  borderRadius: 'calc(var(--radius) + 4px) !important',
  paddingBlock: '1rem !important',
  '--tw-shadow': '0 0 #0000 !important',
})

const featureIcon = css({
  display: 'flex',
  width: '2rem',
  height: '2rem',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'calc(var(--radius) - 2px)',
  backgroundColor: 'color-mix(in oklab, var(--primary) 10%, transparent)',
  color: 'var(--primary)',
  '& svg': { width: '1rem', height: '1rem' },
})

function Features() {
  return () => (
    <div mix={featureGrid}>
      {FEATURES.map(({ Icon, title, description }) => (
        <Card mix={featureCard}>
          <CardHeader mix={css({ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingInline: '1rem !important' })}>
            <div mix={featureIcon}>
              <Icon />
            </div>
            <CardTitle mix={css({ fontSize: '1rem', fontWeight: 500 })}>{title}</CardTitle>
          </CardHeader>
          <CardContent
            mix={css({
              paddingInline: '1rem !important',
              fontSize: '0.875rem',
              lineHeight: 'calc(1.25 / 0.875)',
              color: 'var(--muted-foreground)',
            })}
          >
            {description}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function pages(origin: string): Record<'introduction' | 'installation' | 'theming', PageContent> {
  let registry = (name: string) => `${origin}${routes.registry.item.href({ name })}`
  return {
    introduction: {
      title: 'Introduction',
      description: 'Beautifully designed components for Remix 3. A faithful port of shadcn/ui, works with the shadcn CLI.',
      sourcePath: 'app/actions/docs/pages.tsx',
      blocks: [
        {
          type: 'p',
          text: '**shadcn/remix** is shadcn/ui for [Remix 3](https://remix.run): the same components, the same API and the same styles, written with `remix/component` and its `css()` mixin, with behavior from the [`@remix-run/ui`](https://www.npmjs.com/package/@remix-run/ui) headless primitives.',
        },
        { type: 'h2', text: 'Philosophy' },
        {
          type: 'p',
          text: 'shadcn/remix follows the shadcn model: copy-paste components you own, with zero lock-in and sensible defaults that work immediately. It is not a component library you install — it is the source, distributed through a shadcn registry.',
        },
        {
          type: 'p',
          text: 'Remix 3 components are not React components. A component is a setup function that returns a render function, styles are mixins instead of class names, and interactivity hydrates per `clientEntry`. shadcn/remix keeps the shadcn/ui API — names, props, variants and `data-*` attributes — and translates only what the runtime requires.',
        },
        { type: 'h2', text: 'Why shadcn/remix?' },
        {
          type: 'list',
          items: [
            '**Own Your Code:** Every component is one file in `app/ui`. Change anything.',
            '**Exact Port:** Tailwind classes are translated declaration by declaration, so components match ui.shadcn.com pixel for pixel.',
            '**Server First:** Components render on the server; only interactive ones hydrate.',
            '**No Build Step:** Styles are generated by `css()` at render time — no Tailwind, no PostCSS.',
          ],
        },
        { type: 'h2', text: 'Features' },
        { type: 'features' },
        { type: 'h2', text: 'From shadcn/ui to Remix' },
        {
          type: 'table',
          head: ['shadcn/ui (React)', 'shadcn/remix'],
          rows: [
            ['`className="w-40"`', "`mix={css({ width: '10rem' })}`"],
            ['`<Button asChild><a href="/" /></Button>`', "`<a href=\"/\" mix={buttonVariants()} />`"],
            ['`<DialogTrigger asChild><Button /></DialogTrigger>`', "`<DialogTrigger mix={buttonVariants({ variant: 'outline' })} />`"],
            ['`useState` + `onCheckedChange`', '`let checked = false` + `handle.update()`'],
            ['`lucide-react`', '`#app/ui/icons.tsx` (same icon names)'],
          ],
        },
      ],
    },
    installation: {
      title: 'Installation',
      description: 'How to install and set up shadcn/remix in a Remix 3 app.',
      sourcePath: 'app/actions/docs/pages.tsx',
      blocks: [
        {
          type: 'steps',
          steps: [
            {
              title: 'Create a Remix app',
              blocks: [
                { type: 'p', text: 'Start from the Remix 3 starter, or use an existing Remix 3 app.' },
                { type: 'command', args: 'remix@latest new my-app' },
              ],
            },
            {
              title: 'Install the headless primitives',
              blocks: [
                {
                  type: 'p',
                  text: 'Interactive components (dialogs, menus, selects, tabs, …) build on `@remix-run/ui`.',
                },
                { type: 'install', packages: '@remix-run/ui' },
              ],
            },
            {
              title: 'Add the global styles',
              blocks: [
                {
                  type: 'p',
                  text: 'The `globals` item adds `app/ui/globals.css`: the theme tokens, the Tailwind-equivalent reset, and the animation keyframes.',
                },
                { type: 'command', args: `shadcn@latest add ${registry('globals')}` },
                {
                  type: 'p',
                  text: 'Serve it through your asset server and link it before anything else in `<head>`. It declares `@layer base, rmx;` so component styles always win over the reset.',
                },
                {
                  type: 'code',
                  title: 'app/actions/document.tsx',
                  code: `import { ImportMap } from 'remix/component/server'

import { assets, scriptEntry } from '../assets.ts'

const globalStylesHref = await assets.getHref('app/ui/globals.css')

export function Document(handle: Handle<{ children?: RemixNode }>) {
  return () => (
    <html lang="en">
      <head>
        <link rel="stylesheet" href={globalStylesHref} />
        <ImportMap value={scriptEntry.importMap} />
        <script type="module" src={scriptEntry.href}></script>
      </head>
      <body>{handle.props.children}</body>
    </html>
  )
}`,
                },
              ],
            },
            {
              title: 'Make app/ui browser-reachable',
              blocks: [
                {
                  type: 'p',
                  text: 'Components run in the browser when they hydrate, so allow `app/ui` (and `@remix-run/ui`) in your asset server, and add the `#app/*` import alias the examples use.',
                },
                {
                  type: 'code',
                  title: 'app/assets.ts',
                  lang: 'ts',
                  code: `export const assets = createAssetServer({
  basePath: '/assets',
  allowFiles: ['app/routes.ts', 'app/**/public/**', 'app/ui/**'],
  allowPackages: ['remix', '@remix-run/ui'],
})`,
                },
                {
                  type: 'code',
                  title: 'package.json',
                  lang: 'json',
                  code: `{
  "imports": {
    "#app/*": "./app/*"
  }
}`,
                },
              ],
            },
            {
              title: 'Add components',
              blocks: [
                { type: 'command', args: `shadcn@latest add ${registry('button')}` },
                {
                  type: 'p',
                  text: 'Components that respond to events must render inside a `clientEntry(...)` boundary so they hydrate:',
                },
                {
                  type: 'code',
                  title: 'app/actions/public/settings.tsx',
                  code: `import { clientEntry, type Handle } from 'remix/component'

import { Switch } from '#app/ui/switch.tsx'

export const Settings = clientEntry(import.meta.url, function Settings(handle: Handle) {
  return () => <Switch defaultChecked />
})`,
                },
              ],
            },
          ],
        },
      ],
    },
    theming: {
      title: 'Theming',
      description: 'Using CSS variables and the css() mixin to theme components.',
      sourcePath: 'app/actions/docs/pages.tsx',
      blocks: [
        { type: 'h2', text: 'How it works' },
        {
          type: 'p',
          text: 'Components read colors and radii from CSS variables defined in `app/ui/globals.css` — exactly the shadcn/ui tokens. Change a variable and every component follows.',
        },
        {
          type: 'code',
          lang: 'css',
          title: 'app/ui/globals.css',
          code: `:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --radius: 0.625rem;
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  --primary-foreground: oklch(0.205 0 0);
}`,
        },
        { type: 'h2', text: 'Dark mode' },
        {
          type: 'p',
          text: 'Add the `dark` class to `<html>` to switch themes. Component styles target `.dark &`, the same as Tailwind’s `dark:` variant.',
        },
        { type: 'h2', text: 'Convention' },
        {
          type: 'p',
          text: 'Every color comes as a pair: `--x` for the background and `--x-foreground` for the text on it.',
        },
        {
          type: 'table',
          head: ['Variable', 'Used for'],
          rows: [
            ['`--background` / `--foreground`', 'Page background and default text'],
            ['`--card` / `--card-foreground`', 'Cards'],
            ['`--popover` / `--popover-foreground`', 'Popovers, menus, selects'],
            ['`--primary` / `--primary-foreground`', 'Primary buttons, active states'],
            ['`--secondary` / `--secondary-foreground`', 'Secondary buttons'],
            ['`--muted` / `--muted-foreground`', 'Muted backgrounds and descriptions'],
            ['`--accent` / `--accent-foreground`', 'Hover and highlighted items'],
            ['`--destructive`', 'Destructive actions and errors'],
            ['`--border`, `--input`, `--ring`', 'Borders, inputs, focus rings'],
            ['`--sidebar-*`', 'The sidebar component'],
            ['`--chart-1` … `--chart-5`', 'Charts'],
          ],
        },
        { type: 'h2', text: 'Radius' },
        {
          type: 'p',
          text: '`--radius` drives every corner: `calc(var(--radius) - 4px)` for small elements, `calc(var(--radius) - 2px)` for controls, `var(--radius)` for surfaces and `calc(var(--radius) + 4px)` for cards.',
        },
        { type: 'h2', text: 'Customizing components' },
        {
          type: 'p',
          text: 'Every component accepts `mix`, applied after its own styles. Each `css()` call is its own cascade layer, ordered by first use, so your mix always wins over the component — no `!important`, no class merging.',
        },
        {
          type: 'code',
          code: `<Button variant="outline" mix={css({ borderRadius: '9999px' })}>
  Rounded
</Button>`,
        },
      ],
    },
  }
}

const listItemStyles = css({ '& > li': { marginTop: '0.5rem' } })

/** Renders `**bold**` and inline markdown in list items and paragraphs. */
function Rich(handle: Handle<{ text: string }>) {
  return () => {
    let parts = handle.props.text.split(/\*\*([^*]+)\*\*/g)
    return parts.map((part, index) =>
      index % 2 === 1 ? <strong style={{ fontWeight: 500 }}>{part}</strong> : <InlineText text={part} />,
    )
  }
}

async function renderBlocks(blocks: Block[]): Promise<RemixNode[]> {
  return Promise.all(
    blocks.map(async (block): Promise<RemixNode> => {
      switch (block.type) {
        case 'h2':
          return <H2>{block.text}</H2>
        case 'p':
          return (
            <P>
              <Rich text={block.text} />
            </P>
          )
        case 'list':
          return (
            <ul mix={[listStyles, listItemStyles]}>
              {block.items.map((item) => (
                <li>
                  <Rich text={item} />
                </li>
              ))}
            </ul>
          )
        case 'code':
          return <CodeBlock code={block.code} html={await highlight(block.code, block.lang ?? 'tsx')} title={block.title} />
        case 'command':
          return (
            <div style={{ marginTop: '1.5rem' }}>
              <CommandBlock commands={commandsFor(block.args)} />
            </div>
          )
        case 'install':
          return (
            <div style={{ marginTop: '1.5rem' }}>
              <CommandBlock commands={installCommandsFor(block.packages)} />
            </div>
          )
        case 'steps':
          return (
            <Steps>
              {await Promise.all(
                block.steps.map(async (step) => (
                  <>
                    <Step>{step.title}</Step>
                    {await renderBlocks(step.blocks)}
                  </>
                )),
              )}
            </Steps>
          )
        case 'table':
          return <Table head={block.head} rows={block.rows} />
        case 'features':
          return <Features />
      }
    }),
  )
}

function markdownOf(page: PageContent): string {
  let lines = [`# ${page.title}`, '', page.description]
  let walk = (blocks: Block[], stepDepth = 0) => {
    for (let block of blocks) {
      if (block.type === 'h2') lines.push('', `## ${block.text}`)
      else if (block.type === 'p') lines.push('', block.text)
      else if (block.type === 'list') lines.push('', ...block.items.map((item) => `- ${item}`))
      else if (block.type === 'code') lines.push('', `\`\`\`${block.lang ?? 'tsx'}`, block.code, '```')
      else if (block.type === 'command') lines.push('', '```bash', `npx ${block.args}`, '```')
      else if (block.type === 'install') lines.push('', '```bash', `npm install ${block.packages}`, '```')
      else if (block.type === 'table') {
        lines.push('', `| ${block.head.join(' | ')} |`, `| ${block.head.map(() => '---').join(' | ')} |`)
        for (let row of block.rows) lines.push(`| ${row.join(' | ')} |`)
      } else if (block.type === 'features') {
        lines.push('', ...FEATURES.map((feature) => `- **${feature.title}:** ${feature.description}`))
      } else if (block.type === 'steps') {
        block.steps.forEach((step, index) => {
          lines.push('', `### ${stepDepth + index + 1}. ${step.title}`)
          walk(step.blocks)
        })
      }
    }
  }
  walk(page.blocks)
  return lines.join('\n')
}

/** Builds a docs section page (Introduction, Installation, Theming) with highlighted code. */
export async function docsPage(key: 'introduction' | 'installation' | 'theming', context: DocsPageContext) {
  let page = pages(context.origin)[key]
  let body = await renderBlocks(page.blocks)
  let toc: TocItem[] = page.blocks
    .filter((block): block is Extract<Block, { type: 'h2' }> => block.type === 'h2')
    .map((block) => ({ id: slugify(block.text), title: block.text, depth: 2 }))

  return (
    <Document title={key === 'introduction' ? undefined : page.title} description={page.description}>
      <DocsLayout
        pathname={context.pathname}
        nav={context.nav}
        stars={context.stars}
        url={context.url}
        title={page.title}
        description={page.description}
        toc={toc}
        markdown={markdownOf(page)}
        sourcePath={page.sourcePath}
        previous={context.neighbours.previous}
        next={context.neighbours.next}
      >
        {body}
      </DocsLayout>
    </Document>
  )
}
