// Browser-side theme state for the docs chrome. `localStorage.theme` is 'light' | 'dark' | 'system'
// (missing = system), the same contract as the no-flash script in `app/actions/document.tsx`.

export type Theme = 'light' | 'dark' | 'system'

export const THEME_CHANGE_EVENT = 'site:themechange'

const META_THEME_COLORS = { light: '#ffffff', dark: '#0a0a0a' }

export function readTheme(): Theme {
  let stored = localStorage.getItem('theme')
  return stored === 'light' || stored === 'dark' ? stored : 'system'
}

export function resolveTheme(theme: Theme): 'light' | 'dark' {
  if (theme !== 'system') return theme
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** Applies a theme to `<html>` without transitions flashing, persists it, and notifies listeners. */
export function setTheme(theme: Theme) {
  localStorage.setItem('theme', theme)
  applyTheme(theme)
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
}

export function applyTheme(theme: Theme) {
  let dark = resolveTheme(theme) === 'dark'
  let root = document.documentElement
  // Like next-themes' `disableTransitionOnChange`: colors switch in one frame.
  let style = document.createElement('style')
  style.textContent = '*,*::before,*::after{transition:none!important}'
  document.head.append(style)
  root.classList.toggle('dark', dark)
  root.style.colorScheme = dark ? 'dark' : 'light'
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', dark ? META_THEME_COLORS.dark : META_THEME_COLORS.light)
  // Reading a computed style forces a restyle, so the colors apply while transitions are off.
  void getComputedStyle(document.body).opacity
  requestAnimationFrame(() => style.remove())
}

/** Keeps `system` in sync with the OS setting for the lifetime of `signal`. */
export function followSystemTheme(signal: AbortSignal) {
  matchMedia('(prefers-color-scheme: dark)').addEventListener(
    'change',
    () => {
      if (readTheme() === 'system') {
        applyTheme('system')
        window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
      }
    },
    { signal },
  )
}
