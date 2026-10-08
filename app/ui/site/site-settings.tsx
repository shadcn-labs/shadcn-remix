import { clientEntry, css, on, type Handle } from 'remix/component'

import { buttonVariants } from '../button.tsx'
import { MonitorIcon, MoonIcon, SettingsIcon, SunIcon } from '../icons.tsx'
import { Popover, PopoverContent, PopoverTrigger } from '../popover.tsx'
import { kbd } from './styles.ts'
import { THEME_CHANGE_EVENT, followSystemTheme, readTheme, resolveTheme, setTheme, type Theme } from './theme.ts'

const triggerStyles = css({ width: '2rem', height: '2rem' })

const contentStyles = css({
  width: '14rem !important',
  padding: '0.5rem !important',
  '&[data-state="open"]': { '--tw-enter-scale': '1' },
  '&[data-state="closed"]': { '--tw-exit-scale': '1' },
  '.dark &': { backgroundColor: 'black' },
})

const rowStyles = css({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' })
const labelStyles = css({ display: 'flex', alignItems: 'center', gap: '0.5rem' })
const labelTextStyles = css({ width: '3rem', fontSize: '0.875rem', lineHeight: 'calc(1.25 / 0.875)' })

const switcherStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  borderRadius: '9999px',
  backgroundColor: 'var(--background)',
  boxShadow: 'inset 0 0 0 1px var(--border)',
})

const optionStyles = css({
  position: 'relative',
  display: 'flex',
  width: '2rem',
  height: '2rem',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '9999px',
  color: 'var(--muted-foreground)',
  transitionProperty: 'color, box-shadow',
  transitionDuration: '150ms',
  '&:hover': { color: 'var(--foreground)' },
  '&[data-active="true"]': { color: 'var(--foreground)', boxShadow: 'inset 0 0 0 1px var(--border)' },
  '& svg': { width: '1rem', height: '1rem' },
})

const OPTIONS = [
  { value: 'system', Icon: MonitorIcon },
  { value: 'light', Icon: SunIcon },
  { value: 'dark', Icon: MoonIcon },
] as const

/** pdfcn's settings popover: the theme switcher, with `D` toggling light/dark anywhere. */
export const SiteSettings = clientEntry(import.meta.url, function SiteSettings(handle: Handle) {
  let theme: Theme | undefined

  handle.queueTask(() => {
    theme = readTheme()
    void handle.update()
    followSystemTheme(handle.signal)
    window.addEventListener(
      THEME_CHANGE_EVENT,
      () => {
        theme = readTheme()
        void handle.update()
      },
      { signal: handle.signal },
    )
    document.addEventListener(
      'keydown',
      (event) => {
        let target = event.target
        let typing =
          target instanceof HTMLElement &&
          (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
        if (typing || event.metaKey || event.ctrlKey || event.altKey || event.key.toLowerCase() !== 'd') return
        setTheme(resolveTheme(readTheme()) === 'dark' ? 'light' : 'dark')
      },
      { signal: handle.signal },
    )
  })

  return () => (
    <Popover>
      <PopoverTrigger aria-label="Settings" mix={[buttonVariants({ variant: 'ghost', size: 'icon' }), triggerStyles]}>
        <SettingsIcon />
      </PopoverTrigger>
      <PopoverContent align="end" mix={contentStyles}>
        <div mix={css({ display: 'flex', flexDirection: 'column', gap: '0.5rem' })}>
          <div mix={rowStyles}>
            <div mix={labelStyles}>
              <span mix={labelTextStyles}>Theme</span>
              <kbd mix={kbd}>D</kbd>
            </div>
            {theme === undefined ? (
              <div style={{ display: 'flex', height: '2rem', width: '6rem' }} />
            ) : (
              <div role="radiogroup" aria-label="Theme" mix={switcherStyles}>
                {OPTIONS.map(({ value, Icon }) => (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={theme === value ? 'true' : 'false'}
                    aria-label={`Switch to ${value} theme`}
                    data-active={String(theme === value)}
                    mix={[optionStyles, on('click', () => setTheme(value))]}
                  >
                    <Icon />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
})
