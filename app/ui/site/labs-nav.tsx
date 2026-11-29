import { clientEntry, css, on, ref, type Handle } from 'remix/component'

import { Button } from '../button.tsx'
import { ArrowUpRightIcon, ChevronDownIcon } from '../icons.tsx'
import { LABS_LATEST, LABS_NAV_SECTIONS, withUtm, type LabsNavLink } from './constants.ts'

const triggerStyles = css({
  '&:hover, .dark &:hover': { backgroundColor: 'transparent' },
  '& svg': { width: '0.75rem', height: '0.75rem', transition: 'transform 200ms' },
  '&[aria-expanded="true"] svg': { transform: 'rotate(180deg)' },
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
  maxHeight: 'calc(100dvh - var(--header-height))',
  overflowY: 'auto',
  overscrollBehaviorY: 'contain',
  backgroundColor: 'var(--background)',
  boxShadow: '0 1px 0 0 var(--border)',
  '.dark &': { backgroundColor: 'black' },
  '@media (max-width: 63.99rem)': {
    bottom: 0,
    scrollbarWidth: 'none',
    backgroundColor: 'color-mix(in oklab, var(--background) 90%, transparent)',
    backdropFilter: 'blur(8px)',
    boxShadow: 'none',
  },
})

const panelInnerStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '3rem',
  paddingInline: '1.5rem',
  paddingBlock: '1.5rem',
  '@media (min-width: 64rem)': {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '1.25rem',
    paddingBlock: '1rem',
    paddingInlineStart: '2.25rem',
  },
  '@media (min-width: 86rem)': { gap: '2rem' },
})

const sectionStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  minWidth: 0,
  '@media (min-width: 64rem)': {
    minWidth: '11rem',
    gap: '0.75rem',
    '&[data-labs-section="latest"]': { minWidth: '16rem' },
    '&[data-labs-section="registries"], &[data-labs-section="skills"]': { minWidth: '18rem' },
  },
})

const sectionTitleStyles = css({
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
})

const listStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  '@media (min-width: 64rem)': {
    display: 'block',
    '& > li': { breakInside: 'avoid', paddingBlockEnd: '0.25rem' },
    '&[data-columns]': { columns: '2', columnGap: '1rem' },
  },
})

const linkStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.25rem',
  fontSize: '1.5rem',
  lineHeight: 'calc(2 / 1.5)',
  fontWeight: 500,
  overflowWrap: 'anywhere',
  textUnderlineOffset: '4px',
  textDecorationColor: 'color-mix(in oklab, var(--muted-foreground) 50%, transparent)',
  textDecorationThickness: '1px',
  '&:hover, &:focus-visible': { textDecorationLine: 'underline', outlineStyle: 'none' },
  '& svg': { width: '1.5rem', height: '1.5rem', flexShrink: 0 },
  '@media (min-width: 64rem)': {
    display: 'flex',
    width: '100%',
    fontSize: '1rem',
    lineHeight: 1.5,
    fontWeight: 400,
    '& svg': { width: '1rem', height: '1rem' },
  },
})

const arrowMotion = css({
  '& svg': { transition: 'transform 150ms ease' },
  '@media (prefers-reduced-motion: no-preference)': {
    '&:hover svg, &:focus-visible svg': { transform: 'translate(2px, -2px)' },
  },
})

const latestStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  borderRadius: 'var(--radius)',
  borderWidth: '1px',
  backgroundColor: 'var(--background)',
  padding: '1rem',
  fontSize: '1rem',
  transitionProperty: 'color, background-color, border-color',
  transitionDuration: '150ms',
  '&:hover, &:focus-visible': { borderColor: 'color-mix(in oklab, var(--foreground) 25%, transparent)' },
  '@media (min-width: 64rem)': { flex: '1 1 0%', maxWidth: '15rem', gap: '0.5rem', padding: '0.75rem' },
})

const latestNameStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'calc(var(--radius) - 2px)',
  backgroundColor: 'var(--muted)',
  minHeight: '4rem',
  fontSize: '1.5rem',
  lineHeight: 'calc(2 / 1.5)',
  fontWeight: 500,
  '@media (min-width: 64rem)': { flex: '1 1 0%', minHeight: '2rem' },
})

const latestTextStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.25rem',
  fontSize: '1rem',
  '@media (min-width: 64rem)': { fontSize: '0.875rem' },
  '& svg': { width: '1rem', height: '1rem', flexShrink: 0 },
})

function ExternalLink(handle: Handle<{ item: LabsNavLink }>) {
  return () => (
    <a href={withUtm(handle.props.item.href)} target="_blank" rel="noopener noreferrer" mix={[linkStyles, arrowMotion]}>
      {handle.props.item.name}
      <ArrowUpRightIcon />
    </a>
  )
}

/** The Shadcn Labs project switcher next to the logo, as on every Shadcn Labs site. */
export const LabsNav = clientEntry(import.meta.url, function LabsNav(handle: Handle) {
  let open = false
  let trigger: HTMLButtonElement | undefined
  let panelId = `${handle.id}-labs-nav`
  let setOpen = (next: boolean) => {
    open = next
    void handle.update()
  }
  let close = () => {
    setOpen(false)
    trigger?.focus()
  }

  handle.queueTask(() => {
    document.addEventListener(
      'keydown',
      (event) => {
        if (event.key === 'Escape' && open) close()
      },
      { signal: handle.signal },
    )
  })

  return () => (
    <>
      <Button
        variant="ghost"
        size="icon-sm"
        type="button"
        aria-expanded={open ? 'true' : 'false'}
        aria-controls={open ? panelId : undefined}
        aria-label="Shadcn Labs projects"
        mix={[
          triggerStyles,
          ref((node) => { trigger = node }),
          on('click', () => setOpen(!open)),
        ]}
      >
        <ChevronDownIcon strokeWidth={2.5} />
      </Button>
      {open ? (
        <>
          <nav id={panelId} aria-label="Shadcn Labs projects" mix={[
            panelStyles,
            on('click', (event) => {
              if (event.target instanceof Element && event.target.closest('a')) close()
            }),
          ]}>
            <div mix={panelInnerStyles}>
              <div data-labs-section="latest" mix={sectionStyles}>
                <div mix={sectionTitleStyles}>Latest</div>
                <a href={withUtm(LABS_LATEST.href)} target="_blank" rel="noopener noreferrer" mix={[latestStyles, arrowMotion]}>
                  <span mix={latestNameStyles}>{LABS_LATEST.name}</span>
                  <span mix={latestTextStyles}>
                    {LABS_LATEST.description}
                    <ArrowUpRightIcon />
                  </span>
                </a>
              </div>
              {LABS_NAV_SECTIONS.map((section) => (
                <div key={section.id} data-labs-section={section.id} mix={sectionStyles}>
                  <div mix={sectionTitleStyles}>{section.title}</div>
                  <ul mix={listStyles} data-columns={section.id === 'registries' ? '' : undefined}>
                    {section.items.map((item) => (
                      <li key={item.href}><ExternalLink item={item} /></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
          <button type="button" tabIndex={-1} aria-label="Close menu" mix={[backdropStyles, on('click', close)]} />
        </>
      ) : null}
    </>
  )
})
