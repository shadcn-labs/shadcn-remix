import { clientEntry, css, on, ref, type Handle } from 'remix/component'

import { BunIcon, NpmIcon, PnpmIcon, YarnIcon } from './brand-icons.tsx'
import { transitionColors } from './styles.ts'

const SYNC_EVENT = 'site:tabs'

export interface SiteTabsProps {
  /** Tab values and labels, in order. */
  tabs: Array<{ value: string; label: string }>
  defaultValue: string
  /**
   * Shared preference key: every `SiteTabs` with the same key follows the same choice, and it is
   * remembered in `localStorage` (the package manager).
   */
  storageKey?: string
  variant: 'underline' | 'package-manager' | 'list'
}

const pmIcons: Record<string, typeof NpmIcon> = { pnpm: PnpmIcon, npm: NpmIcon, yarn: YarnIcon, bun: BunIcon }

const underlineList = css({
  display: 'flex',
  justifyContent: 'flex-start',
  gap: '1rem',
  borderRadius: 0,
  backgroundColor: 'transparent',
  paddingInline: 0,
})

const underlineTrigger = css({
  ...transitionColors,
  borderBottom: '2px solid transparent',
  paddingInline: 0,
  paddingBottom: '0.75rem',
  fontSize: '1rem',
  lineHeight: 1.5,
  fontWeight: 500,
  color: 'var(--muted-foreground)',
  '&:hover': { color: 'var(--primary)' },
  '&[aria-selected="true"]': { borderColor: 'var(--primary)', color: 'var(--foreground)' },
})

const pmList = css({ display: 'flex', alignItems: 'center', gap: '0.25rem' })

const pmTrigger = css({
  transitionProperty: 'color, box-shadow',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '150ms',
  display: 'inline-flex',
  height: '1.75rem',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.375rem',
  borderRadius: 'calc(var(--radius) - 2px)',
  borderWidth: '1px',
  borderColor: 'transparent',
  paddingInline: '0.5rem',
  paddingBottom: '0.25rem',
  paddingTop: '0.125rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  fontWeight: 500,
  whiteSpace: 'nowrap',
  color: 'var(--foreground)',
  '.dark &': { color: 'var(--muted-foreground)' },
  '&[aria-selected="true"]': { borderColor: 'var(--input)', backgroundColor: 'var(--background)' },
  '.dark &[aria-selected="true"]': {
    color: 'var(--foreground)',
    backgroundColor: 'color-mix(in oklab, var(--input) 30%, transparent)',
  },
})

/**
 * Tab buttons for server-rendered panels. The panels are the following siblings of this element's
 * parent marked `data-tab-panel="<value>"` inside the closest `[data-slot="site-tabs"]`; only the
 * buttons hydrate, so highlighted code never crosses the client boundary.
 */
export const SiteTabs = clientEntry(import.meta.url, function SiteTabs(handle: Handle<SiteTabsProps>) {
  let value = handle.props.defaultValue
  let root: HTMLElement | null = null

  let show = (next: string) => {
    if (!handle.props.tabs.some((tab) => tab.value === next)) return
    value = next
    for (let panel of root?.querySelectorAll<HTMLElement>(':scope [data-tab-panel]') ?? []) {
      if (panel.closest('[data-slot="site-tabs"]') !== root) continue
      panel.hidden = panel.dataset.tabPanel !== value
    }
    void handle.update()
  }

  let select = (next: string) => {
    show(next)
    let { storageKey } = handle.props
    if (!storageKey) return
    localStorage.setItem(storageKey, next)
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: storageKey, value: next } }))
  }

  return () => {
    let { tabs, variant, storageKey } = handle.props
    let isPm = variant === 'package-manager'
    return (
      <div
        role="tablist"
        mix={[
          variant === 'list' ? listStyles : isPm ? pmList : underlineList,
          ref((node, signal) => {
            root = node.closest('[data-slot="site-tabs"]')
            if (!storageKey) return
            let stored = localStorage.getItem(storageKey)
            if (stored) show(stored)
            window.addEventListener(
              SYNC_EVENT,
              (event) => {
                let { key, value: next } = (event as CustomEvent<{ key: string; value: string }>).detail
                if (key === storageKey && next !== value) show(next)
              },
              { signal },
            )
          }),
        ]}
      >
        {isPm && pmIcons[value] ? <PmIcon name={value} /> : null}
        {tabs.map((tab) => {
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={tab.value === value ? 'true' : 'false'}
              mix={[variant === 'list' ? listTrigger : isPm ? pmTrigger : underlineTrigger, on('click', () => select(tab.value))]}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
    )
  }
})

const listStyles = css({ display: 'flex', flexDirection: 'column', gap: '0.25rem', padding: '0.5rem' })

const listTrigger = css({
  display: 'flex',
  height: '2.25rem',
  alignItems: 'center',
  borderRadius: 'calc(var(--radius) - 2px)',
  paddingInline: '0.5rem',
  textAlign: 'left',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
  transitionProperty: 'color, background-color',
  transitionDuration: '150ms',
  '&:hover': { color: 'var(--foreground)' },
  '&[aria-selected="true"]': { backgroundColor: 'var(--accent)', color: 'var(--foreground)' },
})

const pmIconStyles = css({
  marginInlineEnd: '0.5rem',
  width: '1rem',
  height: '1rem',
  color: 'var(--muted-foreground)',
})

function PmIcon(handle: Handle<{ name: string }>) {
  return () => {
    let Icon = pmIcons[handle.props.name]!
    return <Icon mix={pmIconStyles} />
  }
}
