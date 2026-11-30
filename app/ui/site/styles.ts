import { css } from 'remix/component'

/** Tailwind `transition-colors`. */
export const transitionColors = {
  transitionProperty:
    'color, background-color, border-color, outline-color, text-decoration-color, fill, stroke',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '150ms',
} as const

/** `sr-only` */
export const srOnly = css({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  borderWidth: 0,
})

/** pdfcn `container-wrapper`: full-width band with a small gutter. */
export const containerWrapper = css({ marginInline: 'auto', width: '100%', paddingInline: '0.5rem' })

/** pdfcn `container`: centered 1400px column. */
export const container = css({
  marginInline: 'auto',
  width: '100%',
  maxWidth: '1400px',
  paddingInline: '1rem',
  '@media (min-width: 64rem)': { paddingInline: '2rem' },
})

/** `no-scrollbar` */
export const noScrollbar = css({
  scrollbarWidth: 'none',
  '&::-webkit-scrollbar': { display: 'none' },
})

/** pdfcn's `Kbd`. */
export const kbd = css({
  pointerEvents: 'none',
  display: 'inline-flex',
  height: '1.25rem',
  width: 'fit-content',
  minWidth: '1.25rem',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.25rem',
  borderRadius: 'calc(var(--radius) - 4px)',
  paddingInline: '0.25rem',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.75rem',
  lineHeight: 1,
  fontWeight: 400,
  color: 'var(--muted-foreground)',
  userSelect: 'none',
  backgroundColor: 'rgb(0 0 0 / 0.05)',
  boxShadow: 'inset 0 -1px 2px rgb(0 0 0 / 0.1)',
  '.dark &': {
    backgroundColor: 'rgb(255 255 255 / 0.1)',
    boxShadow: 'inset 0 -1px 2px rgb(255 255 255 / 0.1)',
  },
  '[data-slot="tooltip-content"] &': {
    backgroundColor: 'rgb(255 255 255 / 0.2)',
    color: 'var(--background)',
    boxShadow: 'inset 0 -1px 2px rgb(255 255 255 / 0.2)',
  },
  '.dark [data-slot="tooltip-content"] &': {
    backgroundColor: 'rgb(0 0 0 / 0.1)',
    boxShadow: 'inset 0 -1px 2px rgb(0 0 0 / 0.1)',
  },
  '& svg:not([class*="size-"])': { width: '0.75rem', height: '0.75rem' },
})

/** shadcn `PopoverContent` for top-layer `[popover]` surfaces positioned by `@remix-run/ui`. */
export const popoverSurface = css({
  margin: 0,
  zIndex: 50,
  borderRadius: 'calc(var(--radius) - 2px)',
  borderWidth: '1px',
  backgroundColor: 'var(--popover)',
  color: 'var(--popover-foreground)',
  padding: '1rem',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  outlineStyle: 'none',
  '&:popover-open': {
    animation: 'enter 150ms',
    '--tw-enter-opacity': 0,
    '--tw-enter-scale': 0.95,
    '--tw-enter-translate-y': '-0.5rem',
  },
})

/** shadcn `DropdownMenuContent`. */
export const menuSurface = css({
  margin: 0,
  zIndex: 50,
  minWidth: '8rem',
  overflowX: 'hidden',
  overflowY: 'auto',
  borderRadius: 'calc(var(--radius) - 2px)',
  borderWidth: '1px',
  backgroundColor: 'var(--popover)',
  color: 'var(--popover-foreground)',
  padding: '0.25rem',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  '&:popover-open': {
    animation: 'enter 150ms',
    '--tw-enter-opacity': 0,
    '--tw-enter-scale': 0.95,
    '--tw-enter-translate-y': '-0.5rem',
  },
})

/** shadcn `DropdownMenuItem`. */
export const menuItem = css({
  position: 'relative',
  display: 'flex',
  cursor: 'default',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: 'calc(var(--radius) - 4px)',
  paddingInline: '0.5rem',
  paddingBlock: '0.375rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  outlineStyle: 'none',
  userSelect: 'none',
  '&[data-highlighted="true"], &:focus-visible': {
    backgroundColor: 'var(--accent)',
    color: 'var(--accent-foreground)',
  },
  '& svg': { pointerEvents: 'none', flexShrink: 0 },
  '& svg:not([class*="size-"])': { width: '1rem', height: '1rem' },
  '& svg:not([class*="text-"])': { color: 'var(--muted-foreground)' },
})

/** Docs prose inline code (`mdx` `code` with string children). */
export const inlineCode = css({
  position: 'relative',
  borderRadius: 'calc(var(--radius) - 2px)',
  backgroundColor: 'var(--muted)',
  paddingInline: '0.3rem',
  paddingBlock: '0.2rem',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.8rem',
  overflowWrap: 'break-word',
  outlineStyle: 'none',
})

/** Docs prose link. */
export const proseLink = css({
  fontWeight: 500,
  textDecorationLine: 'underline',
  textUnderlineOffset: '4px',
})
