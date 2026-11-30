import { clientEntry, css, on, type Handle, type RemixNode } from 'remix/component'

import { buttonVariants } from '../button.tsx'
import { PACKAGE_MANAGERS, PACKAGE_MANAGER_STORAGE_KEY, type PackageManager } from './constants.ts'
import { CopyButton } from './copy-button.tsx'
import { SiteTabs } from './site-tabs.tsx'

// ---------------------------------------------------------------------------------------------
// Package-manager command block (pdfcn `CodeBlockCommand`)
// ---------------------------------------------------------------------------------------------

const commandStyles = css({
  position: 'relative',
  overflow: 'hidden',
  borderRadius: 'var(--radius)',
  backgroundColor: 'var(--code)',
  color: 'var(--code-foreground)',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
})

const commandHeaderStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  borderBottom: '1px solid color-mix(in oklab, var(--border) 50%, transparent)',
  paddingInline: '0.75rem',
  paddingBlock: '0.25rem',
})

const commandPanelStyles = css({ paddingInline: '1rem', paddingBlock: '0.875rem', overflowX: 'auto' })
const commandCodeStyles = css({ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', lineHeight: 1 })

/** Tab order matches pdfcn: bun, npm, pnpm, yarn (pnpm selected by default). */
const TAB_ORDER: PackageManager[] = ['bun', 'npm', 'pnpm', 'yarn']

export function commandsFor(args: string): Record<PackageManager, string> {
  return {
    pnpm: `pnpm dlx ${args}`,
    npm: `npx ${args}`,
    yarn: `yarn dlx ${args}`,
    bun: `bunx --bun ${args}`,
  }
}

export function installCommandsFor(packages: string): Record<PackageManager, string> {
  return {
    pnpm: `pnpm add ${packages}`,
    npm: `npm install ${packages}`,
    yarn: `yarn add ${packages}`,
    bun: `bun add ${packages}`,
  }
}

export function CommandBlock(handle: Handle<{ commands: Record<PackageManager, string> }>) {
  return () => (
    <div data-slot="site-tabs" mix={commandStyles}>
      <div mix={commandHeaderStyles}>
        <SiteTabs
          variant="package-manager"
          storageKey={PACKAGE_MANAGER_STORAGE_KEY}
          defaultValue="pnpm"
          tabs={TAB_ORDER.filter((pm) => PACKAGE_MANAGERS.includes(pm)).map((pm) => ({ value: pm, label: pm }))}
        />
      </div>
      {TAB_ORDER.map((pm) => (
        <div data-tab-panel={pm} hidden={pm !== 'pnpm'}>
          <div mix={commandPanelStyles}>
            <pre>
              <code mix={commandCodeStyles}>
                <span style={{ userSelect: 'none' }}>$ </span>
                {handle.props.commands[pm]}
              </code>
            </pre>
          </div>
          <CopyButton value={handle.props.commands[pm]} appearance="command" />
        </div>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------------------------
// Underline tabs (Installation: Command | Manual)
// ---------------------------------------------------------------------------------------------

const underlineTabsStyles = css({
  position: 'relative',
  marginTop: '1.5rem',
  width: '100%',
  '& > [data-tab-panel]': { position: 'relative', marginTop: '1.5rem' },
})

export function UnderlineTabs(handle: Handle<{ tabs: { value: string; label: string; content: RemixNode }[] }>) {
  return () => {
    let [first] = handle.props.tabs
    return (
      <div data-slot="site-tabs" mix={underlineTabsStyles}>
        <SiteTabs
          variant="underline"
          defaultValue={first.value}
          tabs={handle.props.tabs.map(({ value, label }) => ({ value, label }))}
        />
        {handle.props.tabs.map((tab) => (
          <div data-tab-panel={tab.value} hidden={tab !== first}>
            {tab.content}
          </div>
        ))}
      </div>
    )
  }
}

// ---------------------------------------------------------------------------------------------
// Component preview (shadcn `ComponentPreviewTabs`)
// ---------------------------------------------------------------------------------------------

const previewStyles = css({
  position: 'relative',
  marginTop: '1rem',
  marginBottom: '3rem',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  borderRadius: 'calc(var(--radius) + 4px)',
  borderWidth: '1px',
})

const previewAreaStyles = css({
  position: 'relative',
  display: 'flex',
  minHeight: '350px',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '2.5rem',
})

const codeAreaStyles = css({
  position: 'relative',
  overflow: 'hidden',
  borderTopWidth: '1px',
  '& [data-slot="code-block"]': { margin: '0 !important', borderRadius: 0, borderWidth: 0 },
  '& pre': { maxHeight: '18rem' },
  '[data-slot="component-preview"]:not([data-code-visible]) & > [data-code="full"]': { display: 'none' },
  '[data-slot="component-preview"][data-code-visible] & > [data-code="peek"]': { display: 'none' },
})

const peekOverlayStyles = css({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  paddingBottom: '1rem',
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to top, var(--code), color-mix(in oklab, var(--code) 60%, transparent), transparent)',
  },
})

export interface ComponentPreviewProps {
  /** The rendered example (a client entry). */
  preview: RemixNode
  /** Full source code block. */
  code: RemixNode
  /** First lines of the source, shown behind the "View Code" button. */
  codePeek: RemixNode
  align?: 'center' | 'start' | 'end'
  /** Fixed preview height for full-page examples such as the sidebar. */
  height?: string
}

const previewAlignItems = { center: 'center', start: 'flex-start', end: 'flex-end' }

export function ComponentPreview(handle: Handle<ComponentPreviewProps>) {
  return () => {
    let { preview, code, codePeek, align = 'center', height } = handle.props
    return (
      <div data-slot="component-preview" mix={previewStyles}>
        <div
          data-slot="preview"
          style={{
            alignItems: previewAlignItems[align],
            ...(height ? { height, padding: 0, overflow: 'hidden' } : {}),
          }}
          mix={previewAreaStyles}
        >
          {preview}
        </div>
        <div data-slot="code" mix={codeAreaStyles}>
          <div data-code="peek" style={{ position: 'relative' }}>
            {codePeek}
            <div mix={peekOverlayStyles}>
              <ViewCodeButton />
            </div>
          </div>
          <div data-code="full">{code}</div>
        </div>
      </div>
    )
  }
}

const viewCodeStyles = css({
  position: 'relative',
  zIndex: 10,
  borderRadius: 'var(--radius)',
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  '--tw-shadow': '0 0 #0000',
  '&:hover': { backgroundColor: 'var(--muted)' },
})

export const ViewCodeButton = clientEntry(import.meta.url, function ViewCodeButton() {
  return () => (
    <button
      type="button"
      mix={[
        buttonVariants({ variant: 'outline', size: 'sm' }),
        viewCodeStyles,
        on('click', (event) => {
          let preview = event.currentTarget.closest<HTMLElement>('[data-slot="component-preview"]')
          if (preview) preview.dataset.codeVisible = ''
        }),
      ]}
    >
      View Code
    </button>
  )
})
