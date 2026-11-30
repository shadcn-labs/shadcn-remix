import * as fs from 'node:fs/promises'

import type { Heading, ListItem, PhrasingContent, RootContent } from 'mdast'
import { toString } from 'mdast-util-to-string'
import { css, type Handle, type RemixNode } from 'remix/component'

import { routes } from '../../routes.ts'
import { Alert, AlertDescription } from '../../ui/alert.tsx'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card.tsx'
import {
  BlocksIcon,
  ClipboardCopyIcon,
  Code2Icon,
  InfoIcon,
  LayoutGridIcon,
  SunMoonIcon,
  ZapIcon,
} from '../../ui/icons.tsx'
import { CodeBlock } from '../../ui/site/code-block.tsx'
import type { PackageManager } from '../../ui/site/constants.ts'
import {
  CommandBlock,
  ComponentPreview,
  UnderlineTabs,
  commandsFor,
  installCommandsFor,
} from '../../ui/site/docs-blocks.tsx'
import type { TocItem } from '../../ui/site/docs-toc.tsx'
import { H2, H3, P, Step, Steps, Table, listStyles, orderedListStyles, slugify } from '../../ui/site/prose.tsx'
import { inlineCode, proseLink } from '../../ui/site/styles.ts'
import type { ComponentDoc } from './components/catalog.ts'
import { loadExample, type LoadedExample } from './components/examples.ts'
import { highlight, type CodeLanguage } from './highlight.ts'
import { parseMarkdown, readArray, readRecord, readString } from './source.ts'

/**
 * Renders docs markdown with the site's prose components, and exports it as clean markdown for
 * "Copy Page", the `.md` mirrors, and `/llms-full.txt`. Block directives stand for components:
 *
 * - `::command{args="shadcn@latest add …"}` / `::install{packages="…"}` — package-manager tabs.
 * - `:::steps` — numbered steps; each `###` heading inside starts a step.
 * - `::::tabs` holding `:::tab[Label]` blocks — underline tabs.
 * - `:::callout` — an info alert.
 * - `::features` — the feature grid from the page's `features` frontmatter.
 * - `::example{name="button-demo" height="600px"}` — a live example with its source.
 * - `::component-install` — the component's CLI and manual installation tabs.
 * - `::api-reference` — the component's `api` frontmatter as prop tables.
 *
 * `{{origin}}` anywhere in the body (code, links, attributes) becomes the request origin.
 */
export interface DocPage {
  /** Repository path of the markdown file, for errors. */
  path: string
  title: string
  description: string
  /** Markdown after the frontmatter. */
  body: string
  /** Read by `::features`. */
  features?: Feature[]
  /** Set on component pages; read by `::component-install` and `::api-reference`. */
  component?: ComponentDoc
}

export interface Feature {
  icon: FeatureIcon
  title: string
  description: string
}

const FEATURE_ICONS = {
  zap: ZapIcon,
  'sun-moon': SunMoonIcon,
  'layout-grid': LayoutGridIcon,
  'code-2': Code2Icon,
  'clipboard-copy': ClipboardCopyIcon,
  blocks: BlocksIcon,
}
type FeatureIcon = keyof typeof FEATURE_ICONS

/** Validates a page's `features` frontmatter. */
export function readFeatures(value: unknown, where: string): Feature[] {
  return readArray(value, where).map((item, index) => {
    let at = `${where}[${index}]`
    let feature = readRecord(item, at)
    let icon = readString(feature.icon, `${at}.icon`)
    if (!Object.hasOwn(FEATURE_ICONS, icon)) {
      throw new Error(`${at}.icon must be one of ${Object.keys(FEATURE_ICONS).join(', ')}`)
    }
    return {
      icon: icon as FeatureIcon,
      title: readString(feature.title, `${at}.title`),
      description: readString(feature.description, `${at}.description`),
    }
  })
}

interface Context {
  page: DocPage
  origin: string
  /** The body with the origin substituted; node positions index into it. */
  source: string
}

type Directive = Extract<RootContent, { type: 'containerDirective' | 'leafDirective' }>

interface DirectiveHandler {
  render(node: Directive, context: Context): RemixNode | Promise<RemixNode>
  /** The directive as plain markdown. */
  markdown(node: Directive, context: Context): string | Promise<string>
  /** Headings the directive renders, for the table of contents. */
  toc?(node: Directive, context: Context): TocItem[]
}

// --- Page rendering ------------------------------------------------------------------------------

/** The page body as site components, and its table of contents (top-level `##`/`###` headings). */
export async function renderDocPage(page: DocPage, origin: string): Promise<{ body: RemixNode[]; toc: TocItem[] }> {
  let { root, source } = parseMarkdown(page.body, origin)
  let context: Context = { page, origin, source }
  let body = await renderBlocks(root.children, context)
  let toc = root.children.flatMap((node): TocItem[] => {
    if (node.type === 'heading' && (node.depth === 2 || node.depth === 3)) {
      let title = toString(node)
      return [{ id: slugify(title), title, depth: node.depth }]
    }
    if (node.type === 'leafDirective' || node.type === 'containerDirective') {
      return directive(node, context).toc?.(node, context) ?? []
    }
    return []
  })
  return { body, toc }
}

function renderBlocks(nodes: RootContent[], context: Context): Promise<RemixNode[]> {
  return Promise.all(nodes.map((node) => renderBlock(node, context)))
}

async function renderBlock(node: RootContent, context: Context): Promise<RemixNode> {
  switch (node.type) {
    case 'heading': {
      if (node.depth === 2) return <H2>{toString(node)}</H2>
      if (node.depth === 3) return <H3>{toString(node)}</H3>
      break
    }
    case 'paragraph': {
      return <P>{renderInline(node.children, context)}</P>
    }
    case 'list': {
      return (
        <ul mix={node.ordered ? orderedListStyles : listStyles}>
          {await Promise.all(node.children.map(async (item) => <li>{await renderListItem(item, context)}</li>))}
        </ul>
      )
    }
    case 'code': {
      let lang = codeLanguage(node.lang, context)
      let title = node.meta ? /(?:^|\s)title="([^"]*)"/.exec(node.meta)?.[1] : undefined
      return <CodeBlock code={node.value} html={await highlight(node.value, lang)} title={title} />
    }
    case 'table': {
      let [head, ...rows] = node.children
      return (
        <Table
          head={head?.children.map((cell) => toString(cell)) ?? []}
          rows={rows.map((row) => row.children.map((cell) => <>{renderInline(cell.children, context)}</>))}
        />
      )
    }
    case 'containerDirective':
    case 'leafDirective': {
      return directive(node, context).render(node, context)
    }
    default: {
      break
    }
  }
  throw unsupported(node, context)
}

function renderListItem(item: ListItem, context: Context): RemixNode | Promise<RemixNode[]> {
  let [first, ...rest] = item.children
  // Tight list items render their text directly, without a paragraph.
  if (first?.type === 'paragraph' && rest.length === 0) return renderInline(first.children, context)
  return renderBlocks(item.children, context)
}

function renderInline(nodes: PhrasingContent[], context: Context): RemixNode[] {
  return nodes.map((node): RemixNode => {
    switch (node.type) {
      case 'text': {
        return node.value
      }
      case 'inlineCode': {
        return <code mix={inlineCode}>{node.value}</code>
      }
      case 'strong': {
        return <strong style={{ fontWeight: 500 }}>{renderInline(node.children, context)}</strong>
      }
      case 'emphasis': {
        return <em>{renderInline(node.children, context)}</em>
      }
      case 'break': {
        return <br />
      }
      case 'link': {
        return (
          <a
            href={node.url}
            mix={proseLink}
            {...(/^https?:/.test(node.url) ? { target: '_blank', rel: 'noreferrer' } : {})}
          >
            {renderInline(node.children, context)}
          </a>
        )
      }
      default: {
        break
      }
    }
    throw unsupported(node, context)
  })
}

const CODE_LANGUAGES: CodeLanguage[] = ['tsx', 'ts', 'bash', 'css', 'json', 'text']

function codeLanguage(lang: string | null | undefined, context: Context): CodeLanguage {
  if (!lang) return 'tsx'
  if (!CODE_LANGUAGES.includes(lang as CodeLanguage)) {
    throw new Error(`${context.page.path}: unsupported code language "${lang}" (use ${CODE_LANGUAGES.join(', ')})`)
  }
  return lang as CodeLanguage
}

function unsupported(node: { type: string; position?: { start: { line: number } } }, context: Context): Error {
  let detail = node.type === 'heading' ? `heading level ${(node as Heading).depth}` : `"${node.type}"`
  return new Error(`${context.page.path}: unsupported markdown ${detail} at body line ${node.position?.start.line}`)
}

// --- Clean markdown --------------------------------------------------------------------------------

/**
 * The page as plain markdown: the source text with every directive resolved (example sources
 * inlined as tsx code blocks, install commands spelled out, the origin substituted).
 */
export async function docPageMarkdown(page: DocPage, origin: string): Promise<string> {
  let { root, source } = parseMarkdown(page.body, origin)
  let body = await markdownOf(root.children, { page, origin, source })
  return [`# ${page.title}`, '', page.description, '', body.trim()].join('\n')
}

/** Concatenates the source of `nodes` (and the whitespace between them), resolving directives. */
async function markdownOf(
  nodes: RootContent[],
  context: Context,
  map: (node: RootContent) => string | Promise<string> = (node) => markdownOfNode(node, context),
): Promise<string> {
  let parts = await Promise.all(nodes.map(map))
  let text = ''
  let previous: RootContent | undefined
  for (let [index, node] of nodes.entries()) {
    if (previous) text += context.source.slice(positionOf(previous).end.offset, positionOf(node).start.offset)
    text += parts[index]
    previous = node
  }
  return text
}

function markdownOfNode(node: RootContent, context: Context): string | Promise<string> {
  if (node.type === 'containerDirective' || node.type === 'leafDirective') {
    return directive(node, context).markdown(node, context)
  }
  let position = positionOf(node)
  return context.source.slice(position.start.offset, position.end.offset)
}

/** Parsed markdown always carries source positions; the clean-markdown export slices by them. */
function positionOf(node: RootContent): NonNullable<RootContent['position']> {
  if (!node.position) throw new Error(`markdown ${node.type} node has no source position`)
  return node.position
}

function fence(code: string, lang: string): string {
  return `\`\`\`${lang}\n${code.trimEnd()}\n\`\`\``
}

function tableCell(text: string): string {
  return `\`${text.replaceAll('|', '\\|')}\``
}

// --- Directives ------------------------------------------------------------------------------------

function directive(node: Directive, context: Context): DirectiveHandler {
  let handler = Object.hasOwn(DIRECTIVES, node.name) ? DIRECTIVES[node.name] : undefined
  if (!handler) {
    throw new Error(`${context.page.path}: unknown directive "${node.name}" at body line ${node.position?.start.line}`)
  }
  return handler
}

function attribute(node: Directive, name: string, context: Context): string {
  let value = node.attributes?.[name]
  if (!value) throw new Error(`${context.page.path}: ::${node.name} needs a ${name} attribute`)
  return value
}

/** Children without the `[label]` paragraph of a container directive. */
function contentOf(node: Directive): RootContent[] {
  return node.children.filter((child) => !(child.type === 'paragraph' && child.data?.directiveLabel))
}

function labelOf(node: Directive, context: Context): string {
  let label = node.children.find((child) => child.type === 'paragraph' && child.data?.directiveLabel)
  if (!label) throw new Error(`${context.page.path}: :::${node.name} needs a [label]`)
  return toString(label)
}

function tabsOf(node: Directive, context: Context): Directive[] {
  return contentOf(node).map((child) => {
    if (child.type !== 'containerDirective' || child.name !== 'tab') {
      throw new Error(`${context.page.path}: ::::tabs may only contain :::tab blocks`)
    }
    return child
  })
}

function component(node: Directive, context: Context): ComponentDoc {
  let doc = context.page.component
  if (!doc) throw new Error(`${context.page.path}: ::${node.name} only works on component pages`)
  return doc
}

async function example(node: Directive, context: Context): Promise<LoadedExample> {
  let name = attribute(node, 'name', context)
  let loaded = await loadExample(name)
  if (!loaded) throw new Error(`${context.page.path} references missing example ${name}`)
  return loaded
}

function commandBlock(commands: Record<PackageManager, string>): RemixNode {
  return (
    <div style={{ marginTop: '1.5rem' }}>
      <CommandBlock commands={commands} />
    </div>
  )
}

function registryItemUrl(name: string, origin: string): string {
  return `${origin}${routes.registry.item.href({ name })}`
}

const uiDir = new URL('../../ui/', import.meta.url)
/** Lines of example source shown behind the "View Code" button. */
const PEEK_LINES = 6

const DIRECTIVES: Record<string, DirectiveHandler> = {
  command: {
    render: (node, context) => commandBlock(commandsFor(attribute(node, 'args', context))),
    markdown: (node, context) => fence(`npx ${attribute(node, 'args', context)}`, 'bash'),
  },
  install: {
    render: (node, context) => commandBlock(installCommandsFor(attribute(node, 'packages', context))),
    markdown: (node, context) => fence(`npm install ${attribute(node, 'packages', context)}`, 'bash'),
  },
  steps: {
    async render(node, context) {
      let children = await Promise.all(
        contentOf(node).map((child) =>
          child.type === 'heading' && child.depth === 3 ? <Step>{toString(child)}</Step> : renderBlock(child, context),
        ),
      )
      return <Steps>{children}</Steps>
    },
    markdown(node, context) {
      let step = 0
      return markdownOf(contentOf(node), context, (child) => {
        if (child.type !== 'heading' || child.depth !== 3) return markdownOfNode(child, context)
        step += 1
        return `### ${step}. ${toString(child)}`
      })
    },
  },
  tabs: {
    async render(node, context) {
      let tabs = await Promise.all(
        tabsOf(node, context).map(async (tab) => {
          let label = labelOf(tab, context)
          return { value: slugify(label), label, content: <>{await renderBlocks(contentOf(tab), context)}</> }
        }),
      )
      return <UnderlineTabs tabs={tabs} />
    },
    async markdown(node, context) {
      let tabs = await Promise.all(
        tabsOf(node, context).map(
          async (tab) => `### ${labelOf(tab, context)}\n\n${await markdownOf(contentOf(tab), context)}`,
        ),
      )
      return tabs.join('\n\n')
    },
  },
  tab: {
    render(_node, context) {
      throw new Error(`${context.page.path}: :::tab must be inside ::::tabs`)
    },
    markdown(_node, context) {
      throw new Error(`${context.page.path}: :::tab must be inside ::::tabs`)
    },
  },
  callout: {
    render(node, context) {
      let paragraphs = contentOf(node).map((child) => {
        if (child.type !== 'paragraph') throw unsupported(child, context)
        return <p>{renderInline(child.children, context)}</p>
      })
      return (
        <Alert mix={calloutStyles}>
          <InfoIcon />
          <AlertDescription>{paragraphs}</AlertDescription>
        </Alert>
      )
    },
    async markdown(node, context) {
      let text = await markdownOf(contentOf(node), context)
      return text
        .split('\n')
        .map((line) => (line ? `> ${line}` : '>'))
        .join('\n')
    },
  },
  features: {
    render: (node, context) => <Features features={features(node, context)} />,
    markdown: (node, context) =>
      features(node, context)
        .map((feature) => `- **${feature.title}:** ${feature.description}`)
        .join('\n'),
  },
  example: {
    async render(node, context) {
      let { Component, source } = await example(node, context)
      let peek = source.split('\n').slice(0, PEEK_LINES).join('\n')
      let [fullHtml, peekHtml] = await Promise.all([highlight(source, 'tsx'), highlight(peek, 'tsx')])
      return (
        <ComponentPreview
          preview={<Component />}
          code={<CodeBlock code={source} html={fullHtml} />}
          codePeek={<CodeBlock code={peek} html={peekHtml} copy={false} />}
          height={node.attributes?.height ?? undefined}
        />
      )
    },
    markdown: async (node, context) => {
      let { source } = await example(node, context)
      return fence(source, 'tsx')
    },
  },
  'component-install': {
    async render(node, context) {
      let doc = component(node, context)
      let source = await fs.readFile(new URL(`${doc.slug}.tsx`, uiDir), 'utf-8')
      let deps = ['remix', ...(doc.dependencies ?? [])].join(' ')
      return (
        <UnderlineTabs
          tabs={[
            {
              value: 'cli',
              label: 'Command',
              content: (
                <CommandBlock
                  commands={commandsFor(`shadcn@latest add ${registryItemUrl(doc.slug, context.origin)}`)}
                />
              ),
            },
            {
              value: 'manual',
              label: 'Manual',
              content: (
                <Steps>
                  <Step>Install the following dependencies:</Step>
                  <div style={{ marginTop: '1.5rem' }}>
                    <CommandBlock commands={installCommandsFor(deps)} />
                  </div>
                  <Step>Copy and paste the following code into your project.</Step>
                  <CodeBlock code={source} html={await highlight(source, 'tsx')} title={`app/ui/${doc.slug}.tsx`} />
                  <Step>Update the import paths to match your project setup.</Step>
                </Steps>
              ),
            },
          ]}
        />
      )
    },
    markdown: (node, context) =>
      fence(`npx shadcn@latest add ${registryItemUrl(component(node, context).slug, context.origin)}`, 'bash'),
  },
  'api-reference': {
    render(node, context) {
      return (component(node, context).api ?? []).map((api) => (
        <>
          <H3>{api.name}</H3>
          {api.description ? <P>{api.description}</P> : null}
          {api.props.length ? (
            <Table
              head={['Prop', 'Type', 'Default']}
              rows={api.props.map((prop) => [
                `\`${prop.name}\``,
                <code mix={typeStyles}>{prop.type}</code>,
                prop.default ? `\`${prop.default}\`` : '-',
              ])}
            />
          ) : null}
        </>
      ))
    },
    markdown(node, context) {
      return (component(node, context).api ?? [])
        .map((api) => {
          let lines = [`### ${api.name}`, '']
          if (api.description) lines.push(api.description, '')
          if (api.props.length) {
            lines.push('| Prop | Type | Default |', '| --- | --- | --- |')
            for (let prop of api.props) {
              lines.push(
                `| ${tableCell(prop.name)} | ${tableCell(prop.type)} | ${prop.default ? tableCell(prop.default) : '-'} |`,
              )
            }
          }
          return lines.join('\n').trimEnd()
        })
        .join('\n\n')
    },
    toc: (node, context) =>
      (component(node, context).api ?? []).map((api) => ({ id: slugify(api.name), title: api.name, depth: 3 })),
  },
}

function features(node: Directive, context: Context): Feature[] {
  let list = context.page.features
  if (!list) throw new Error(`${context.page.path}: ::${node.name} needs \`features\` in the frontmatter`)
  return list
}

// --- Styles and components ---------------------------------------------------------------------------

const calloutStyles = css({ marginTop: '1.5rem' })

const typeStyles = css({
  fontFamily: 'var(--font-mono)',
  fontSize: '0.8rem',
  whiteSpace: 'normal',
  color: 'var(--muted-foreground)',
})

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

const featureHeader = css({ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingInline: '1rem !important' })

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

const featureTitle = css({ fontSize: '1rem', fontWeight: 500 })

const featureDescription = css({
  paddingInline: '1rem !important',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--muted-foreground)',
})

function Features(handle: Handle<{ features: Feature[] }>) {
  return () => (
    <div mix={featureGrid}>
      {handle.props.features.map(({ icon, title, description }) => {
        let Icon = FEATURE_ICONS[icon]
        return (
          <Card mix={featureCard}>
            <CardHeader mix={featureHeader}>
              <div mix={featureIcon}>
                <Icon />
              </div>
              <CardTitle mix={featureTitle}>{title}</CardTitle>
            </CardHeader>
            <CardContent mix={featureDescription}>{description}</CardContent>
          </Card>
        )
      })}
    </div>
  )
}
