import { clientEntry, css, on, type Handle } from 'remix/component'

import { ArrowUpRightIcon, ChevronDownIcon } from '../icons.tsx'
import { LABS_LATEST, LABS_NAV_SECTIONS, SITE, withUtm, type LabsNavLink } from './constants.ts'

const triggerStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.25rem',
  borderRadius: 'calc(var(--radius) - 2px)',
  paddingInline: '0.75rem',
  paddingBlock: '0.375rem',
  fontSize: '1rem',
  lineHeight: 1.5,
  fontWeight: 500,
  outlineStyle: 'none',
  '&:focus-visible': { boxShadow: '0 0 0 3px color-mix(in oklab, var(--ring) 50%, transparent)' },
  '& svg': { width: '0.75rem', height: '0.75rem', transition: 'transform 200ms' },
  '&[aria-expanded="true"] svg': { transform: 'rotate(180deg)' },
})

const backdropStyles = css({
  position: 'fixed',
  insetInline: 0,
  top: 'var(--header-height)',
  bottom: 0,
  zIndex: 20,
  cursor: 'default',
  backgroundColor: 'color-mix(in oklab, var(--background) 60%, transparent)',
})

const panelStyles = css({
  position: 'fixed',
  insetInline: 0,
  top: 'var(--header-height)',
  zIndex: 30,
  width: '100vw',
  backgroundColor: 'var(--background)',
  boxShadow: '0 1px 0 0 var(--border)',
  '.dark &': { backgroundColor: 'black' },
  '@media (max-width: 63.99rem)': {
    bottom: 0,
    overflowY: 'auto',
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
  '@media (min-width: 64rem)': { flexDirection: 'row', gap: '2rem', paddingBlock: '1rem', paddingLeft: '2.25rem' },
})

const sectionStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  '@media (min-width: 64rem)': { width: '11rem', gap: '0.75rem' },
  '&[data-wide]': { '@media (min-width: 64rem)': { width: '18rem' } },
  '&[data-latest]': { '@media (min-width: 64rem)': { width: '16rem' } },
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
  '@media (min-width: 64rem)': { display: 'block', columns: 1, gap: '0.25rem' },
  '&[data-columns]': { '@media (min-width: 64rem)': { columns: 2, columnGap: '1.5rem' } },
})

const linkStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.25rem',
  fontSize: '1.5rem',
  lineHeight: 'calc(2 / 1.5)',
  fontWeight: 500,
  whiteSpace: 'nowrap',
  textUnderlineOffset: '4px',
  textDecorationColor: 'color-mix(in oklab, var(--muted-foreground) 50%, transparent)',
  textDecorationThickness: '1px',
  '&:hover, &:focus-visible': { textDecorationLine: 'underline', outlineStyle: 'none' },
  '& svg': { width: '1.5rem', height: '1.5rem', flexShrink: 0 },
  '@media (min-width: 64rem)': {
    display: 'flex',
    width: '100%',
    breakInside: 'avoid',
    marginBottom: '0.25rem',
    fontSize: '1rem',
    lineHeight: 1.5,
    fontWeight: 400,
    '& svg': { width: '1rem', height: '1rem' },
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
  '&:hover': { borderColor: 'color-mix(in oklab, var(--foreground) 25%, transparent)' },
  '@media (min-width: 64rem)': { width: '15rem', gap: '0.5rem', padding: '0.75rem' },
})

const latestNameStyles = css({
  minHeight: '4rem',
  fontSize: '1.5rem',
  lineHeight: 'calc(2 / 1.5)',
  fontWeight: 500,
  '@media (min-width: 64rem)': { minHeight: '2rem', fontSize: '1.5rem' },
})

const latestTextStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.25rem',
  fontSize: '1rem',
  '@media (min-width: 64rem)': { fontSize: '0.875rem' },
  '& svg': { width: '1rem', height: '1rem' },
})

function ExternalLink(handle: Handle<{ item: LabsNavLink }>) {
  return () => (
    <a href={withUtm(handle.props.item.href)} target="_blank" rel="noopener noreferrer" mix={linkStyles}>
      {handle.props.item.name}
      <ArrowUpRightIcon />
    </a>
  )
}

/** The Shadcn Labs project switcher next to the logo, as on every Shadcn Labs site. */
export const LabsNav = clientEntry(import.meta.url, function LabsNav(handle: Handle) {
  let open = false
  let setOpen = (next: boolean) => {
    open = next
    void handle.update()
  }

  handle.queueTask(() => {
    document.addEventListener(
      'keydown',
      (event) => {
        if (event.key === 'Escape' && open) setOpen(false)
      },
      { signal: handle.signal },
    )
  })

  return () => (
    <>
      <button
        type="button"
        aria-expanded={open ? 'true' : 'false'}
        aria-controls="labs-nav"
        mix={[triggerStyles, on('click', () => setOpen(!open))]}
      >
        {SITE.NAME}
        <ChevronDownIcon strokeWidth={2.5} />
      </button>
      {open ? (
        <>
          <button type="button" aria-label="Close menu" mix={[backdropStyles, on('click', () => setOpen(false))]} />
          <div id="labs-nav" mix={panelStyles}>
            <div mix={panelInnerStyles}>
              <div mix={sectionStyles} data-latest="">
                <div mix={sectionTitleStyles}>Latest</div>
                <a href={withUtm(LABS_LATEST.href)} target="_blank" rel="noopener noreferrer" mix={latestStyles}>
                  <span mix={latestNameStyles}>{LABS_LATEST.name}</span>
                  <span mix={latestTextStyles}>
                    {LABS_LATEST.description}
                    <ArrowUpRightIcon />
                  </span>
                </a>
              </div>
              {LABS_NAV_SECTIONS.map((section) => (
                <div
                  mix={sectionStyles}
                  data-wide={section.id === 'registries' || section.id === 'skills' ? '' : undefined}
                >
                  <div mix={sectionTitleStyles}>{section.title}</div>
                  <div mix={listStyles} data-columns={section.id === 'registries' ? '' : undefined}>
                    {section.items.map((item) => (
                      <ExternalLink item={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </>
  )
})
