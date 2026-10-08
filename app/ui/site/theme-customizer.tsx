import { clientEntry, css, on, type Handle } from 'remix/component'

import { buttonVariants } from '../button.tsx'
import { CheckIcon, ShuffleIcon, Undo2Icon, WandSparklesIcon } from '../icons.tsx'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '../sheet.tsx'
import { Tooltip, TooltipContent, TooltipTrigger } from '../tooltip.tsx'
import { kbd } from './styles.ts'

/** Palettes defined in `site/themes.css`; `swatch` is the dot shown in the picker. */
export const THEME_COLORS = [
  { name: 'Default', value: 'default', swatch: 'oklch(20.5% 0 0)', darkSwatch: 'oklch(92.2% 0 0)' },
  { name: 'Blue', value: 'blue', swatch: 'oklch(54.6% 0.245 262.881)' },
  { name: 'Green', value: 'green', swatch: 'oklch(64.8% 0.2 131.684)' },
  { name: 'Amber', value: 'amber', swatch: 'oklch(66.6% 0.179 58.318)' },
  { name: 'Orange', value: 'orange', swatch: 'oklch(64.6% 0.222 41.116)' },
  { name: 'Red', value: 'red', swatch: 'oklch(57.7% 0.245 27.325)' },
  { name: 'Rose', value: 'rose', swatch: 'oklch(58.6% 0.253 17.585)' },
  { name: 'Purple', value: 'purple', swatch: 'oklch(55.8% 0.288 302.321)' },
  { name: 'Violet', value: 'violet', swatch: 'oklch(54.1% 0.281 293.009)' },
  { name: 'Teal', value: 'teal', swatch: 'oklch(60% 0.118 184.704)' },
  { name: 'Yellow', value: 'yellow', swatch: 'oklch(79.5% 0.184 86.047)' },
  { name: 'Mono', value: 'mono', swatch: 'oklch(44.4% 0.011 73.639)' },
] as const

export const THEME_RADII = ['0rem', '0.25rem', '0.5rem', '0.625rem', '0.75rem', '1rem'] as const

export const DEFAULT_THEME_COLOR = 'default'
export const DEFAULT_THEME_RADIUS = '0.625rem'
export const THEME_COLOR_STORAGE_KEY = 'theme-color'
export const THEME_RADIUS_STORAGE_KEY = 'theme-radius'

function applyColor(value: string) {
  let root = document.documentElement
  root.classList.remove(...THEME_COLORS.map((color) => `theme-${color.value}`))
  root.classList.add(`theme-${value}`)
}

const contentStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
  '@media (min-width: 40rem)': { maxWidth: '24rem !important' },
})

const groupLabelStyles = css({
  fontSize: '0.75rem',
  lineHeight: 'calc(1 / 0.75)',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
})

const optionStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: 'calc(var(--radius) - 2px)',
  borderWidth: '1px',
  paddingInline: '0.75rem',
  paddingBlock: '0.375rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  transitionProperty: 'color, background-color, border-color',
  transitionDuration: '150ms',
  '&:hover': { backgroundColor: 'var(--accent)' },
  '&[data-active="true"]': { borderColor: 'var(--primary)', backgroundColor: 'var(--accent)' },
  '& > svg': { marginLeft: 'auto', width: '0.875rem', height: '0.875rem', flexShrink: 0 },
})

const radiusStyles = css({
  borderRadius: 'calc(var(--radius) - 2px)',
  borderWidth: '1px',
  paddingBlock: '0.375rem',
  fontSize: '0.75rem',
  lineHeight: 'calc(1 / 0.75)',
  fontVariantNumeric: 'tabular-nums',
  transitionProperty: 'color, background-color, border-color',
  transitionDuration: '150ms',
  '&:hover': { backgroundColor: 'var(--accent)' },
  '&[data-active="true"]': { borderColor: 'var(--primary)', backgroundColor: 'var(--accent)' },
})

const swatchStyles = css({
  width: '1rem',
  height: '1rem',
  flexShrink: 0,
  borderRadius: '9999px',
  borderWidth: '1px',
  backgroundColor: 'var(--swatch)',
  '.dark &': { backgroundColor: 'var(--swatch-dark, var(--swatch))' },
})

/** shadcn-cssinjs's theme customizer: a sheet to pick the primary color and radius (`C`). */
export const ThemeCustomizer = clientEntry(import.meta.url, function ThemeCustomizer(handle: Handle) {
  let open = false
  let color: string = DEFAULT_THEME_COLOR
  let radius: string = DEFAULT_THEME_RADIUS

  let setColor = (value: string) => {
    color = value
    localStorage.setItem(THEME_COLOR_STORAGE_KEY, value)
    applyColor(value)
    void handle.update()
  }
  let setRadius = (value: string) => {
    radius = value
    localStorage.setItem(THEME_RADIUS_STORAGE_KEY, value)
    document.documentElement.style.setProperty('--radius', value)
    void handle.update()
  }
  let setOpen = (value: boolean) => {
    open = value
    void handle.update()
  }

  handle.queueTask(() => {
    color = localStorage.getItem(THEME_COLOR_STORAGE_KEY) ?? DEFAULT_THEME_COLOR
    radius = localStorage.getItem(THEME_RADIUS_STORAGE_KEY) ?? DEFAULT_THEME_RADIUS
    void handle.update()
    document.addEventListener(
      'keydown',
      (event) => {
        let target = event.target
        let typing =
          target instanceof HTMLElement &&
          (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
        if (typing || event.metaKey || event.ctrlKey || event.altKey || event.key.toLowerCase() !== 'c') return
        event.preventDefault()
        setOpen(!open)
      },
      { signal: handle.signal },
    )
  })

  return () => (
    <>
      <Tooltip>
        <TooltipTrigger
          aria-label="Customize theme"
          mix={[buttonVariants({ variant: 'ghost', size: 'icon-sm' }), on('click', () => setOpen(true))]}
        >
          <WandSparklesIcon />
        </TooltipTrigger>
        <TooltipContent
          mix={css({ '&:popover-open': { display: 'flex' }, alignItems: 'center', gap: '0.5rem', paddingRight: '0.5rem' })}
        >
          Customize <kbd mix={kbd}>C</kbd>
        </TooltipContent>
      </Tooltip>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent mix={contentStyles}>
          <SheetHeader>
            <SheetTitle>Customize</SheetTitle>
            <SheetDescription>Pick a color and radius to match your style.</SheetDescription>
          </SheetHeader>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingInline: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span mix={groupLabelStyles}>Color</span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.5rem' }}>
                {THEME_COLORS.map((item) => (
                  <button
                    type="button"
                    data-active={String(color === item.value)}
                    mix={[optionStyles, on('click', () => setColor(item.value))]}
                  >
                    <span
                      mix={swatchStyles}
                      style={{
                        '--swatch': item.swatch,
                        ...('darkSwatch' in item ? { '--swatch-dark': item.darkSwatch } : {}),
                      }}
                    />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</span>
                    {color === item.value ? <CheckIcon /> : null}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span mix={groupLabelStyles}>Radius</span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: '0.5rem' }}>
                {THEME_RADII.map((item) => (
                  <button
                    type="button"
                    data-active={String(radius === item)}
                    mix={[radiusStyles, on('click', () => setRadius(item))]}
                  >
                    {item.replace('rem', '')}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <SheetFooter mix={css({ flexDirection: 'row !important' })}>
            <button
              type="button"
              mix={[
                buttonVariants({ variant: 'outline', size: 'sm' }),
                on('click', () => {
                  setColor(DEFAULT_THEME_COLOR)
                  setRadius(DEFAULT_THEME_RADIUS)
                }),
              ]}
            >
              <Undo2Icon />
              Reset
            </button>
            <button
              type="button"
              mix={[
                buttonVariants({ variant: 'outline', size: 'sm' }),
                on('click', () => {
                  setColor(THEME_COLORS[Math.floor(Math.random() * THEME_COLORS.length)]!.value)
                  setRadius(THEME_RADII[Math.floor(Math.random() * THEME_RADII.length)]!)
                }),
              ]}
            >
              <ShuffleIcon />
              Shuffle
            </button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
})
