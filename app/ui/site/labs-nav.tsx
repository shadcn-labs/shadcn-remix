import { clientEntry, css, on, ref, type Handle } from 'remix/component'

import { buttonVariants } from '../button.tsx'
import { ArrowUpRightIcon, ChevronDownIcon } from '../icons.tsx'
import { Popover, PopoverContent, PopoverTrigger } from '../popover.tsx'
import { LABS_LATEST, LABS_NAV_SECTIONS, withUtm, type LabsNavLink } from './constants.ts'
import { containerWrapper, noScrollbar, transitionColors } from './styles.ts'

const noop: () => void = () => null

/** `lg:hidden` */
const mobileOnly = css({ '@media (min-width: 64rem)': { display: 'none' } })

/** `hidden lg:block` */
const desktopOnly = css({ display: 'none', '@media (min-width: 64rem)': { display: 'block' } })

const sectionTitleStyles = css({
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
})

/** `latestCardClassName`: the featured project card. */
const latestCardStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  borderRadius: 'var(--radius)',
  borderWidth: '1px',
  borderColor: 'var(--border)',
  backgroundColor: 'var(--background)',
  padding: '1rem',
  fontSize: '1rem',
  lineHeight: 1.5,
  fontWeight: 400,
  textDecorationLine: 'none',
  ...transitionColors,
  '&:hover': { borderColor: 'color-mix(in oklab, var(--foreground) 25%, transparent)' },
})

const latestNameStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'calc(var(--radius) - 2px)',
  backgroundColor: 'var(--muted)',
  fontSize: '1rem',
  lineHeight: 1.5,
  fontWeight: 500,
})

const latestTextStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.25rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--foreground)',
  '& svg': { display: 'inline-flex', flexShrink: 0 },
})

function LatestCardContent(handle: Handle<{ item: LabsNavLink; mobile?: boolean }>) {
  return () => {
    let { item, mobile } = handle.props
    return (
      <>
        <span mix={[latestNameStyles, mobile ? latestNameMobileStyles : latestNameDesktopStyles]}>{item.name}</span>
        <span mix={[latestTextStyles, mobile ? latestTextMobileStyles : null]}>
          {item.description}
          <ArrowUpRightIcon size={16} />
        </span>
      </>
    )
  }
}

// ---------------------------------------------------------------------------------------------
// Mobile (< lg): a popover filling the viewport under the header, like the mobile nav.
// ---------------------------------------------------------------------------------------------

const mobileTriggerStyles = css({
  '&:hover, &:focus-visible, &[data-state="open"], .dark &:hover': { backgroundColor: 'transparent' },
  '& svg': {
    transitionProperty: 'transform',
    transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
    transitionDuration: '200ms',
  },
  '&[aria-expanded="true"] svg': { rotate: '180deg' },
})

/** The mobile nav's full-screen popover: `bg-background/90 backdrop-blur duration-100`. */
export const sheetPopoverStyles = css({
  width: 'var(--radix-popover-content-available-width)',
  height: 'var(--radix-popover-content-available-height)',
  overflowY: 'auto',
  borderRadius: 0,
  borderWidth: 0,
  padding: 0,
  backgroundColor: 'color-mix(in oklab, var(--background) 90%, transparent)',
  '--tw-shadow': '0 0 #0000',
  backdropFilter: 'blur(8px)',
  animationDuration: '100ms',
})

const mobileGroupsStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '3rem',
  overflow: 'auto',
  padding: '1.5rem',
})

const mobileGroupStyles = css({ display: 'flex', flexDirection: 'column', gap: '1rem' })
const mobileLinksStyles = css({ display: 'flex', flexDirection: 'column', gap: '0.75rem' })

const mobileLinkStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.25rem',
  fontSize: '1.5rem',
  lineHeight: 'calc(2 / 1.5)',
  fontWeight: 500,
  '& svg': { display: 'inline-flex', flexShrink: 0 },
})

const latestCardMobileStyles = css({ width: '100%' })
const latestNameMobileStyles = css({ minHeight: '4rem', fontSize: '1.5rem', lineHeight: 'calc(2 / 1.5)' })
const latestTextMobileStyles = css({ fontSize: '1rem', lineHeight: 1.5 })

function LabsNavMobile(handle: Handle) {
  let open = false
  let setOpen = (next: boolean) => {
    open = next
    void handle.update()
  }
  let close = () => setOpen(false)

  return () => (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label="Shadcn Labs projects"
        mix={[buttonVariants({ variant: 'ghost', size: 'icon-sm' }), mobileTriggerStyles]}
      >
        <ChevronDownIcon size={12} strokeWidth={2.5} />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        side="bottom"
        alignOffset={-16}
        sideOffset={14}
        aria-label="Shadcn Labs projects"
        mix={[sheetPopoverStyles, noScrollbar]}
      >
        <div mix={mobileGroupsStyles}>
          <div mix={mobileGroupStyles}>
            <div mix={sectionTitleStyles}>Latest</div>
            <a
              href={withUtm(LABS_LATEST.href)}
              target="_blank"
              rel="noopener noreferrer"
              mix={[latestCardStyles, latestCardMobileStyles, on('click', close)]}
            >
              <LatestCardContent item={LABS_LATEST} mobile />
            </a>
          </div>
          {LABS_NAV_SECTIONS.map((section) => (
            <div key={section.id} mix={mobileGroupStyles}>
              <div mix={sectionTitleStyles}>{section.title}</div>
              <div mix={mobileLinksStyles}>
                {section.items.map((item) => (
                  <a
                    key={item.href}
                    href={withUtm(item.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    mix={[mobileLinkStyles, on('click', close)]}
                  >
                    {item.name}
                    <ArrowUpRightIcon size={24} />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}

// ---------------------------------------------------------------------------------------------
// Desktop (lg+): a Radix NavigationMenu-style panel spanning the viewport under the header. It
// opens on hover (no delay) or click and closes 150ms after the pointer leaves trigger and panel.
// ---------------------------------------------------------------------------------------------

/** Radix NavigationMenu's close delay after the pointer leaves the trigger or the content. */
const CLOSE_DELAY = 150

const desktopTriggerStyles = css({
  display: 'inline-flex',
  width: 'max-content',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'calc(var(--radius) - 2px)',
  backgroundColor: 'transparent',
  padding: '0.375rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  fontWeight: 500,
  transitionProperty: 'color, box-shadow',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '150ms',
  outlineStyle: 'none',
  '&:hover, &:focus, &[data-state="open"]': { color: 'var(--foreground)' },
  '&:focus-visible': {
    '--tw-ring-shadow': '0 0 0 3px color-mix(in oklab, var(--ring) 50%, transparent)',
    boxShadow: 'var(--tw-ring-shadow)',
  },
  '& svg': {
    position: 'relative',
    top: '1px',
    transitionProperty:
      'color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, translate, scale, rotate, filter, backdrop-filter',
    transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
    transitionDuration: '300ms',
  },
  '&[data-state="open"] svg': { rotate: '180deg' },
})

const backdropStyles = css({
  position: 'fixed',
  insetInline: 0,
  top: 'var(--header-height)',
  bottom: 0,
  zIndex: '20',
  cursor: 'default',
  backgroundColor: 'color-mix(in oklab, var(--background) 60%, transparent)',
})

const panelStyles = css({
  position: 'fixed',
  insetInline: 0,
  top: 'var(--header-height)',
  zIndex: '30',
  width: '100vw',
  backgroundColor: 'var(--popover)',
  padding: 0,
  color: 'var(--popover-foreground)',
  boxShadow: '0 1px 0 0 var(--border)',
  // Hover bridge between the trigger and the panel.
  '&::before': { content: '""', position: 'absolute', insetInline: 0, top: '-0.75rem', height: '0.75rem' },
  '.dark &': { backgroundColor: 'black' },
})

const panelRowStyles = css({
  display: 'flex',
  gap: '2rem',
  paddingBlock: '1rem',
  paddingInlineStart: '0.75rem',
})

const sectionStyles = css({
  display: 'flex',
  width: '11rem',
  flexDirection: 'column',
  gap: '0.75rem',
  '&[data-labs-section="registries"], &[data-labs-section="skills"]': { width: '18rem' },
})

const listStyles = css({ columns: '1', gap: '0.25rem' })

/** `columns-2 gap-x-6 space-y-1` */
const registriesListStyles = css({
  columns: '2',
  columnGap: '1.5rem',
  '& > :not(:last-child)': { marginBlockEnd: '0.25rem' },
})

const itemStyles = css({ width: '100%', breakInside: 'avoid' })

const desktopLinkStyles = css({
  display: 'flex',
  width: '100%',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '0.25rem',
  whiteSpace: 'nowrap',
  fontSize: '1rem',
  lineHeight: 1.5,
  fontWeight: 400,
  outlineStyle: 'none',
  textUnderlineOffset: '4px',
  textDecorationColor: 'color-mix(in oklab, var(--muted-foreground) 50%, transparent)',
  textDecorationThickness: '1px',
  transitionProperty: 'all',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '150ms',
  '&:hover, &:focus': { color: 'var(--accent-foreground)', textDecorationLine: 'underline' },
  '& svg': { display: 'inline-flex', flexShrink: 0 },
})

const latestSectionStyles = css({ display: 'flex', width: '16rem', flexDirection: 'column', gap: '0.75rem' })

const latestCardDesktopStyles = css({
  width: '15rem',
  flex: '1 1 0%',
  gap: '0.5rem',
  padding: '0.75rem',
  outlineStyle: 'none',
  '&:hover, &:focus': { color: 'var(--accent-foreground)' },
})

const latestNameDesktopStyles = css({ minHeight: '2rem', flex: '1 1 0%' })

function LabsNavDesktop(handle: Handle) {
  let open = false
  let trigger: HTMLButtonElement | undefined
  let panel: HTMLElement | undefined
  let panelId = `${handle.id}-content`
  let closeTimer = 0
  // Radix NavigationMenu trigger bookkeeping: a click or Escape that closed the menu keeps a
  // hovering pointer from reopening it until the pointer leaves and re-enters the trigger.
  let wasClickClose = false
  let wasEscapeClose = false
  let pointerMoveOpened = false
  let stopListening = noop

  let isInside = (target: EventTarget | null) =>
    target instanceof Node && (!!trigger?.contains(target) || !!panel?.contains(target))

  let onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || event.defaultPrevented) return
    wasEscapeClose = true
    setOpen(false)
    trigger?.focus()
  }
  let onPointerDown = (event: PointerEvent) => {
    if (!isInside(event.target)) setOpen(false)
  }
  let onFocusIn = (event: FocusEvent) => {
    if (!isInside(event.target)) setOpen(false)
  }

  let listen = () => {
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('focusin', onFocusIn)
    let timer = window.setTimeout(() => document.addEventListener('pointerdown', onPointerDown, true))
    stopListening = () => {
      clearTimeout(timer)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('pointerdown', onPointerDown, true)
      stopListening = noop
    }
  }

  let setOpen = (next: boolean) => {
    window.clearTimeout(closeTimer)
    if (next === open) return
    open = next
    if (open) listen()
    else stopListening()
    void handle.update()
  }
  let startCloseTimer = () => {
    window.clearTimeout(closeTimer)
    closeTimer = window.setTimeout(() => setOpen(false), CLOSE_DELAY)
  }

  handle.signal.addEventListener('abort', () => {
    window.clearTimeout(closeTimer)
    stopListening()
  })

  return () => (
    <>
      {open ? (
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close menu"
          mix={[backdropStyles, on('click', () => setOpen(false))]}
        />
      ) : null}
      <button
        type="button"
        aria-label="Shadcn Labs projects"
        aria-expanded={open ? 'true' : 'false'}
        aria-controls={open ? panelId : undefined}
        data-state={open ? 'open' : 'closed'}
        mix={[
          desktopTriggerStyles,
          ref((node) => {
            trigger = node
          }),
          on('pointerenter', () => {
            wasClickClose = false
            wasEscapeClose = false
          }),
          on('pointermove', (event) => {
            if (event.pointerType !== 'mouse') return
            if (wasClickClose || wasEscapeClose || pointerMoveOpened) return
            setOpen(true)
            pointerMoveOpened = true
          }),
          on('pointerleave', (event) => {
            if (event.pointerType !== 'mouse') return
            if (open) startCloseTimer()
            pointerMoveOpened = false
          }),
          on('click', () => {
            wasClickClose = open
            setOpen(!open)
          }),
          on('keydown', (event) => {
            if (event.key !== 'ArrowDown') return
            event.preventDefault()
            if (!open) setOpen(true)
            handle.queueTask(() => panel?.querySelector<HTMLElement>('a')?.focus())
          }),
        ]}
      >
        <ChevronDownIcon size={12} strokeWidth={2.5} />
      </button>
      {open ? (
        <nav
          id={panelId}
          aria-label="Shadcn Labs projects"
          data-state="open"
          mix={[
            panelStyles,
            ref((node) => {
              panel = node
            }),
            on('pointerenter', (event) => {
              if (event.pointerType === 'mouse') window.clearTimeout(closeTimer)
            }),
            on('pointerleave', (event) => {
              if (event.pointerType === 'mouse') startCloseTimer()
            }),
            on('click', (event) => {
              if (event.target instanceof Element && event.target.closest('a')) setOpen(false)
            }),
          ]}
        >
          <div mix={[containerWrapper, css({ paddingInline: '1.5rem' })]}>
            <div mix={panelRowStyles}>
              <div mix={latestSectionStyles}>
                <div mix={sectionTitleStyles}>Latest</div>
                <a
                  href={withUtm(LABS_LATEST.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  mix={[latestCardStyles, latestCardDesktopStyles]}
                >
                  <LatestCardContent item={LABS_LATEST} />
                </a>
              </div>
              {LABS_NAV_SECTIONS.map((section) => (
                <div key={section.id} data-labs-section={section.id} mix={sectionStyles}>
                  <div mix={sectionTitleStyles}>{section.title}</div>
                  <ul mix={section.id === 'registries' ? [listStyles, registriesListStyles] : listStyles}>
                    {section.items.map((item) => (
                      <li key={item.href} mix={itemStyles}>
                        <a href={withUtm(item.href)} target="_blank" rel="noopener noreferrer" mix={desktopLinkStyles}>
                          {item.name}
                          <ArrowUpRightIcon size={16} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </nav>
      ) : null}
    </>
  )
}

/** The Shadcn Labs project switcher next to the logo, as on every Shadcn Labs site. */
export const LabsNav = clientEntry(import.meta.url, function LabsNav() {
  return () => (
    <>
      <div mix={mobileOnly}>
        <LabsNavMobile />
      </div>
      <div mix={desktopOnly}>
        <LabsNavDesktop />
      </div>
    </>
  )
})
