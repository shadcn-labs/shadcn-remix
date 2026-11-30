import { clientEntry, css, on, type Handle, type RemixNode } from 'remix/component'

import { buttonVariants } from '../button.tsx'
import {
  MonitorIcon,
  MoonIcon,
  SettingsIcon,
  SunIcon,
  VibrateIcon,
  VibrateOffIcon,
  Volume2Icon,
  VolumeXIcon,
} from '../icons.tsx'
import { Popover, PopoverContent, PopoverTrigger } from '../popover.tsx'
import {
  FEEDBACK_CHANGE_EVENT,
  isHapticsEnabled,
  isSoundEnabled,
  onHotkey,
  playFeedback,
  setHapticsEnabled,
  setSoundEnabled,
  toggleHaptics,
  toggleSound,
} from './feedback.ts'
import { kbd } from './styles.ts'
import { THEME_CHANGE_EVENT, followSystemTheme, readTheme, resolveTheme, setTheme, type Theme } from './theme.ts'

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
/** The sibling drops the shortcut hints below `md` (`useIsMobile`). */
const desktopKbd = css({ '@media (max-width: 767px)': { display: 'none' } })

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
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '150ms',
  '&:hover': { color: 'var(--foreground)' },
  '&[data-active="true"]': { color: 'var(--foreground)', boxShadow: 'inset 0 0 0 1px var(--border)' },
  '& svg': { width: '1rem', height: '1rem' },
})

const THEME_OPTIONS = [
  { value: 'system', Icon: MonitorIcon },
  { value: 'light', Icon: SunIcon },
  { value: 'dark', Icon: MoonIcon },
] as const

const SWITCH_OPTIONS = [
  { value: true, label: 'on' },
  { value: false, label: 'off' },
] as const

interface SwitcherOption {
  key: string
  label: string
  active: boolean
  icon: RemixNode
  select: () => void
}

function Switcher(handle: Handle<{ label: string; width: string; options?: SwitcherOption[] }>) {
  return () => {
    let { label, width, options } = handle.props
    if (!options) return <div style={{ display: 'flex', height: '2rem', width }} />
    return (
      <div role="radiogroup" aria-label={label} mix={switcherStyles}>
        {options.map((option) => (
          <button
            key={option.key}
            type="button"
            role="radio"
            aria-checked={option.active ? 'true' : 'false'}
            aria-label={option.label}
            data-active={String(option.active)}
            mix={[optionStyles, on('click', option.select)]}
          >
            {option.icon}
          </button>
        ))}
      </div>
    )
  }
}

function SettingsRow(handle: Handle<{ label: string; shortcut: string; children: RemixNode }>) {
  return () => (
    <div mix={rowStyles}>
      <div mix={labelStyles}>
        <span mix={labelTextStyles}>{handle.props.label}</span>
        <kbd mix={[kbd, desktopKbd]}>{handle.props.shortcut}</kbd>
      </div>
      {handle.props.children}
    </div>
  )
}

/**
 * shadcn-cssinjs's settings popover: theme, sound, and haptics switchers. `D`, `S`, and `H` toggle
 * them from anywhere, so the shortcuts live outside the popover content.
 */
export const SiteSettings = clientEntry(import.meta.url, function SiteSettings(handle: Handle) {
  // Unknown until mounted: the server cannot read `localStorage`.
  let theme: Theme | undefined
  let sound: boolean | undefined
  let haptics: boolean | undefined

  let sync = () => {
    theme = readTheme()
    sound = isSoundEnabled()
    haptics = isHapticsEnabled()
    void handle.update()
  }

  let switchTheme = (value: Theme) => {
    playFeedback(value === 'dark' ? 'toggleOff' : 'toggleOn')
    setTheme(value)
  }

  handle.queueTask(() => {
    sync()
    followSystemTheme(handle.signal)
    for (let type of [THEME_CHANGE_EVENT, FEEDBACK_CHANGE_EVENT, 'storage']) {
      window.addEventListener(type, sync, { signal: handle.signal })
    }
    onHotkey('d', () => switchTheme(resolveTheme(readTheme()) === 'dark' ? 'light' : 'dark'), handle.signal)
    onHotkey('s', toggleSound, handle.signal)
    onHotkey('h', toggleHaptics, handle.signal)
  })

  let toggleOptions = (
    name: string,
    current: boolean | undefined,
    set: (value: boolean) => void,
    icons: { on: RemixNode; off: RemixNode },
  ): SwitcherOption[] | undefined =>
    current === undefined
      ? undefined
      : SWITCH_OPTIONS.map(({ value, label }) => ({
          key: label,
          label: `Switch ${name} ${label}`,
          active: current === value,
          icon: value ? icons.on : icons.off,
          select: () => {
            if (value === current) return
            // Feedback reflects the setting before the change, as in the sibling.
            playFeedback(value ? 'toggleOn' : 'toggleOff')
            set(value)
          },
        }))

  return () => (
    <Popover
      onOpenChange={(open) => playFeedback(open ? 'dropdownOpen' : 'dropdownClose', { haptic: false })}
    >
      <PopoverTrigger aria-label="Settings" mix={[buttonVariants({ variant: 'ghost', size: 'icon-sm' })]}>
        <SettingsIcon />
      </PopoverTrigger>
      <PopoverContent align="end" mix={contentStyles}>
        <div mix={css({ display: 'flex', flexDirection: 'column', gap: '0.5rem' })}>
          <SettingsRow label="Theme" shortcut="D">
            <Switcher
              label="Theme"
              width="6rem"
              options={
                theme === undefined
                  ? undefined
                  : THEME_OPTIONS.map(({ value, Icon }) => ({
                      key: value,
                      label: `Switch to ${value} theme`,
                      active: theme === value,
                      icon: <Icon />,
                      select: () => switchTheme(value),
                    }))
              }
            />
          </SettingsRow>
          <SettingsRow label="Sound" shortcut="S">
            <Switcher
              label="Sound"
              width="5rem"
              options={toggleOptions('sound', sound, setSoundEnabled, { on: <Volume2Icon />, off: <VolumeXIcon /> })}
            />
          </SettingsRow>
          <SettingsRow label="Haptics" shortcut="H">
            <Switcher
              label="Haptics"
              width="5rem"
              options={toggleOptions('haptics', haptics, setHapticsEnabled, {
                on: <VibrateIcon />,
                off: <VibrateOffIcon />,
              })}
            />
          </SettingsRow>
        </div>
      </PopoverContent>
    </Popover>
  )
})
