import { clientEntry, css, ref, type Handle } from 'remix/component'

import { PACKAGE_MANAGER_STORAGE_KEY, type PackageManager } from './constants.ts'
import { CopyButton } from './copy-button.tsx'
import { SITE_TABS_SYNC_EVENT, SiteTabs } from './site-tabs.tsx'

// shadcn-cssinjs `CommandBox`: package-manager tabs over an `add` command whose registry item
// name flips through every item of the registry.

/** Tab order matches the docs command blocks: bun, npm, pnpm, yarn (pnpm selected by default). */
const PM_ORDER: PackageManager[] = ['bun', 'npm', 'pnpm', 'yarn']
const PM_RUN: Record<PackageManager, string> = { bun: 'bunx --bun', npm: 'npx', pnpm: 'pnpm dlx', yarn: 'yarn' }
const DEFAULT_PM: PackageManager = 'pnpm'

/** Time each name stays on screen, and the length of its exit and enter transitions. */
const FLIP_INTERVAL_MS = 1500
const FLIP_TRANSITION_MS = 300
const FLIP_OFFSET = '12px'

const boxStyles = css({
  position: 'relative',
  width: '100%',
  maxWidth: '36rem',
  overflow: 'hidden',
  borderRadius: 'var(--radius)',
  backgroundColor: 'var(--code)',
  color: 'var(--code-foreground)',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
})

const headerStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  borderBottom: '1px solid color-mix(in oklab, var(--border) 50%, transparent)',
  paddingInline: '0.75rem',
  paddingBlock: '0.25rem',
})

const preStyles = css({ translate: '0 -1px', overflowX: 'auto', paddingInline: '1rem', paddingBlock: '0.875rem' })

const codeStyles = css({
  display: 'block',
  textAlign: 'left',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.875rem',
  color: 'var(--muted-foreground)',
  '@media (width < 40rem)': { lineHeight: '1.5rem' },
})

const prefixStyles = css({ display: 'block', '@media (min-width: 40rem)': { display: 'inline-block' } })
const lineBreakStyles = css({ userSelect: 'none', '@media (min-width: 40rem)': { display: 'none' } })
const flipStyles = css({ display: 'inline-block', color: 'var(--foreground)' })

export interface CommandBoxProps {
  /** Registry base URL ending in `/r/`. */
  registry: string
  /** Registry item names, in display order. */
  names: string[]
}

/** Server-rendered box; only the tabs and the command line hydrate. */
export function CommandBox(handle: Handle<CommandBoxProps>) {
  return () => (
    <div data-slot="site-tabs" mix={boxStyles}>
      <div mix={headerStyles}>
        <SiteTabs
          variant="package-manager"
          storageKey={PACKAGE_MANAGER_STORAGE_KEY}
          defaultValue={DEFAULT_PM}
          tabs={PM_ORDER.map((pm) => ({ value: pm, label: pm }))}
        />
      </div>
      <CommandLine registry={handle.props.registry} names={handle.props.names} />
    </div>
  )
}

/**
 * The `add` command for the selected package manager, cycling the item name. Follows the shared
 * package-manager preference that `SiteTabs` stores and broadcasts; copying takes the name on screen.
 */
export const CommandLine = clientEntry(import.meta.url, function CommandLine(handle: Handle<CommandBoxProps>) {
  let pm: PackageManager = DEFAULT_PM
  let index = 0

  let setPm = (value: string | null) => {
    if (!value || !Object.hasOwn(PM_RUN, value) || value === pm) return
    pm = value as PackageManager
    void handle.update()
  }

  let startFlipping = (node: HTMLElement, signal: AbortSignal) => {
    setPm(localStorage.getItem(PACKAGE_MANAGER_STORAGE_KEY))
    window.addEventListener(
      SITE_TABS_SYNC_EVENT,
      (event) => {
        let { key, value } = (event as CustomEvent<{ key: string; value: string }>).detail
        if (key === PACKAGE_MANAGER_STORAGE_KEY) setPm(value)
      },
      { signal },
    )

    let reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    let flipping = false
    let timer = setInterval(async () => {
      if (flipping || handle.props.names.length < 2) return
      flipping = true
      try {
        let animate = !reducedMotion.matches
        // Like motion's AnimatePresence mode="wait": the name leaves downward, then the next one
        // drops in from above. The exit holds its end state until the enter replaces it.
        let exit = animate
          ? node.animate(
              [
                { opacity: 1, translate: '0 0' },
                { opacity: 0, translate: `0 ${FLIP_OFFSET}` },
              ],
              {
                duration: FLIP_TRANSITION_MS,
                easing: 'ease-in',
                fill: 'forwards',
              },
            )
          : undefined
        await exit?.finished
        if (signal.aborted) return
        index = (index + 1) % handle.props.names.length
        await handle.update()
        if (animate) {
          node.animate(
            [
              { opacity: 0, translate: `0 -${FLIP_OFFSET}` },
              { opacity: 1, translate: '0 0' },
            ],
            {
              duration: FLIP_TRANSITION_MS,
              easing: 'ease-out',
            },
          )
        }
        exit?.cancel()
      } catch {
        // The animation was cancelled because the node left the page.
      } finally {
        flipping = false
      }
    }, FLIP_INTERVAL_MS)
    signal.addEventListener('abort', () => clearInterval(timer))
  }

  return () => {
    let { registry, names } = handle.props
    let name = names[index % names.length] ?? ''
    return (
      <div>
        <pre mix={preStyles}>
          <code data-language="bash" mix={codeStyles}>
            <span mix={prefixStyles}>
              <span style={{ userSelect: 'none' }}>$ </span>
              {PM_RUN[pm]} shadcn add{' '}
              <span aria-hidden="true" mix={lineBreakStyles}>
                \
              </span>
            </span>
            <span>{registry}</span>
            <span aria-live="off" mix={[flipStyles, ref(startFlipping)]}>
              {name}
            </span>
            <span>.json</span>
          </code>
        </pre>
        <CopyButton value={`${PM_RUN[pm]} shadcn@latest add ${registry}${name}.json`} appearance="command" />
      </div>
    )
  }
})
