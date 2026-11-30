import { clientEntry, css, navigate, on, ref, type Handle } from 'remix/component'

import { buttonVariants } from '../button.tsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../dialog.tsx'
import { ArrowRightIcon, CircleDashedIcon, CornerDownLeftIcon, SearchIcon } from '../icons.tsx'
import type { NavLink, SiteNav } from './constants.ts'
import { playFeedback } from './feedback.ts'
import { kbd, noScrollbar, srOnly } from './styles.ts'

const triggerStyles = css({
  position: 'relative',
  height: '2rem',
  width: '100%',
  justifyContent: 'flex-start',
  paddingLeft: '0.625rem',
  fontWeight: 400,
  backgroundColor: 'var(--surface)',
  color: 'color-mix(in oklab, var(--surface-foreground) 60%, transparent)',
  '--tw-shadow': '0 0 #0000',
  '.dark &': { backgroundColor: 'var(--card)' },
  '@media (min-width: 40rem)': { paddingRight: '3rem' },
  '@media (min-width: 48rem)': { width: '10rem' },
  '@media (min-width: 64rem)': { width: '14rem' },
  '@media (min-width: 80rem)': { width: '16rem' },
})

const wideOnly = css({ display: 'none', '@media (min-width: 64rem)': { display: 'inline-flex' } })
const narrowOnly = css({ display: 'inline-flex', '@media (min-width: 64rem)': { display: 'none' } })
const shortcutStyles = css({
  position: 'absolute',
  top: '0.375rem',
  right: '0.375rem',
  display: 'none',
  gap: '0.25rem',
  '@media (min-width: 40rem)': { display: 'flex' },
})

const contentStyles = css({
  borderRadius: 'calc(var(--radius) + 4px) !important',
  borderWidth: '0 !important',
  backgroundClip: 'padding-box',
  padding: '0.5rem !important',
  paddingBottom: '2.75rem !important',
  gap: '0 !important',
  '--tw-shadow': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  '--tw-ring-shadow': '0 0 0 4px color-mix(in oklab, oklch(0.922 0 0) 80%, transparent)',
  '.dark &': {
    backgroundColor: 'oklch(0.205 0 0)',
    '--tw-ring-shadow': '0 0 0 4px oklch(0.269 0 0)',
  },
})

const inputWrapStyles = css({
  display: 'flex',
  height: '2.25rem',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: 'calc(var(--radius) - 2px)',
  borderWidth: '1px',
  borderColor: 'var(--input)',
  backgroundColor: 'color-mix(in oklab, var(--input) 50%, transparent)',
  paddingInline: '0.75rem',
  '& svg': { width: '1rem', height: '1rem', flexShrink: 0, opacity: 0.5 },
})

const inputStyles = css({
  display: 'flex',
  height: '2.25rem',
  width: '100%',
  borderRadius: 'calc(var(--radius) - 2px)',
  backgroundColor: 'transparent',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  outlineStyle: 'none',
  '&::placeholder': { color: 'var(--muted-foreground)' },
})

const listStyles = css({
  minHeight: '20rem',
  maxHeight: '300px',
  overflowX: 'hidden',
  overflowY: 'auto',
  scrollPaddingTop: '0.5rem',
  scrollPaddingBottom: '0.375rem',
})

const headingStyles = css({
  scrollMarginTop: '4rem',
  padding: '0.75rem',
  paddingBottom: '0.25rem',
  fontSize: '0.75rem',
  lineHeight: 'calc(1 / 0.75)',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
})

const itemStyles = css({
  position: 'relative',
  display: 'flex',
  height: '2.25rem',
  cursor: 'default',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: 'calc(var(--radius) - 2px)',
  borderWidth: '1px',
  borderColor: 'transparent',
  paddingInline: '0.75rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  fontWeight: 500,
  userSelect: 'none',
  '&[data-selected="true"]': {
    borderColor: 'var(--input)',
    backgroundColor: 'color-mix(in oklab, var(--input) 50%, transparent)',
  },
  '& svg': { pointerEvents: 'none', width: '1rem', height: '1rem', flexShrink: 0, color: 'var(--muted-foreground)' },
})

const emptyStyles = css({
  paddingBlock: '3rem',
  textAlign: 'center',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--muted-foreground)',
})

const footerStyles = css({
  position: 'absolute',
  insetInline: 0,
  bottom: 0,
  zIndex: 20,
  display: 'flex',
  height: '2.5rem',
  alignItems: 'center',
  gap: '0.5rem',
  overflow: 'hidden',
  borderBottomLeftRadius: 'calc(var(--radius) + 4px)',
  borderBottomRightRadius: 'calc(var(--radius) + 4px)',
  borderTop: '1px solid oklch(0.97 0 0)',
  backgroundColor: 'oklch(0.985 0 0)',
  paddingInline: '1rem',
  fontSize: '0.75rem',
  lineHeight: 'calc(1 / 0.75)',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
  '.dark &': { borderTopColor: 'oklch(0.371 0 0)', backgroundColor: 'oklch(0.269 0 0)' },
})

interface Group {
  heading: string
  icon: 'page' | 'component'
  items: NavLink[]
}

/** The ⌘K search dialog of the shadcn/pdfcn docs: pages and components, keyboard navigable. */
export const CommandMenu = clientEntry(import.meta.url, function CommandMenu(handle: Handle<{ nav: SiteNav }>) {
  let open = false
  let query = ''
  let selected = 0
  let input: HTMLInputElement | null = null
  let isMac = true

  let setOpen = (next: boolean) => {
    if (next !== open) playFeedback(next ? 'modalOpen' : 'modalClose', { haptic: false })
    open = next
    query = ''
    selected = 0
    void handle.update()
  }

  let groups = (): Group[] => {
    let { nav } = handle.props
    let pages = [...nav.main, ...nav.sections].filter(
      (link, index, all) => all.findIndex((other) => other.href === link.href) === index,
    )
    let match = (link: NavLink) => link.title.toLowerCase().includes(query.trim().toLowerCase())
    return [
      { heading: 'Pages', icon: 'page' as const, items: pages.filter(match) },
      { heading: 'Components', icon: 'component' as const, items: nav.components.filter(match) },
    ].filter((group) => group.items.length > 0)
  }

  let go = (href: string) => {
    setOpen(false)
    void navigate(href)
  }

  handle.queueTask(() => {
    isMac = /Mac|iPhone|iPad/.test(navigator.platform)
    void handle.update()
    document.addEventListener(
      'keydown',
      (event) => {
        let {target} = event
        let typing =
          target instanceof HTMLElement &&
          (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
        if ((event.key === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !typing)) {
          event.preventDefault()
          setOpen(!open)
        }
      },
      { signal: handle.signal },
    )
  })

  return () => {
    let visible = groups()
    let flat = visible.flatMap((group) => group.items)
    selected = Math.min(selected, Math.max(flat.length - 1, 0))
    let index = -1

    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger mix={[buttonVariants({ variant: 'secondary' }), triggerStyles]}>
          <span mix={wideOnly}>Search documentation...</span>
          <span mix={narrowOnly}>Search...</span>
          <span mix={shortcutStyles}>
            <kbd mix={kbd}>{isMac ? '⌘' : 'Ctrl'}</kbd>
            <kbd mix={[kbd, css({ aspectRatio: '1 / 1' })]}>K</kbd>
          </span>
        </DialogTrigger>
        <DialogContent showCloseButton={false} mix={contentStyles}>
          <DialogHeader mix={srOnly}>
            <DialogTitle>Search documentation...</DialogTitle>
            <DialogDescription>Search for a command to run...</DialogDescription>
          </DialogHeader>
          <div mix={inputWrapStyles}>
            <SearchIcon />
            <input
              placeholder="Search documentation..."
              value={query}
              autoFocus
              aria-label="Search documentation"
              mix={[
                inputStyles,
                ref((node) => {
                  input = node
                }),
                on('input', (event) => {
                  query = event.currentTarget.value
                  selected = 0
                  void handle.update()
                }),
                on('keydown', (event) => {
                  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                    event.preventDefault()
                    let step = event.key === 'ArrowDown' ? 1 : -1
                    selected = (selected + step + flat.length) % Math.max(flat.length, 1)
                    void handle
                      .update()
                      .then(() =>
                        input
                          ?.closest('[role="dialog"]')
                          ?.querySelector('[data-selected="true"]')
                          ?.scrollIntoView({ block: 'nearest' }),
                      )
                  } else if (event.key === 'Enter' && flat[selected]) {
                    event.preventDefault()
                    go(flat[selected]!.href)
                  }
                }),
              ]}
            />
          </div>
          <div role="listbox" mix={[listStyles, noScrollbar]}>
            {flat.length === 0 ? <div mix={emptyStyles}>No results found.</div> : null}
            {visible.map((group) => (
              <div role="group" aria-label={group.heading}>
                <div mix={headingStyles}>{group.heading}</div>
                {group.items.map((item) => {
                  index++
                  let itemIndex = index
                  return (
                    <a
                      href={item.href}
                      role="option"
                      aria-selected={itemIndex === selected ? 'true' : 'false'}
                      data-selected={itemIndex === selected ? 'true' : 'false'}
                      mix={[
                        itemStyles,
                        on('pointermove', () => {
                          if (selected === itemIndex) return
                          selected = itemIndex
                          void handle.update()
                        }),
                        on('click', (event) => {
                          event.preventDefault()
                          go(item.href)
                        }),
                      ]}
                    >
                      {group.icon === 'page' ? <ArrowRightIcon /> : <CircleDashedIcon />}
                      {item.title}
                    </a>
                  )
                })}
              </div>
            ))}
          </div>
          <div mix={footerStyles}>
            <kbd mix={kbd}>
              <CornerDownLeftIcon />
            </kbd>
            Go to Page
          </div>
        </DialogContent>
      </Dialog>
    )
  }
})
