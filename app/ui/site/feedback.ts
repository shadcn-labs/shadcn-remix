/**
 * Sound and haptic feedback for the docs chrome, matching shadcn-cssinjs's `useFeedback()`.
 *
 * Preferences live in `localStorage` under the sibling's keys (`sound-enabled`,
 * `haptics-enabled`; JSON booleans, off by default). Elements opt in declaratively with
 * `data-sound="<SoundName>"`; one delegated click listener (`installFeedback()`, run by the
 * script entry) plays the sound and fires the haptic for them.
 */
import { playSound } from './audio.ts'
import { triggerHaptic, type HapticPreset } from './haptics.ts'
import { SOUNDS, type SoundName } from './sounds.ts'

export type { SoundName }

export const SOUND_STORAGE_KEY = 'sound-enabled'
export const HAPTICS_STORAGE_KEY = 'haptics-enabled'

/** Window event fired after either preference changes in this tab. */
export const FEEDBACK_CHANGE_EVENT = 'site:feedback'

const HAPTIC_PRESETS: Partial<Record<SoundName, HapticPreset>> = {
  blur: 'light',
  checkbox: 'light',
  click: 'medium',
  copy: 'selection',
  deselect: 'light',
  error: 'error',
  focus: 'light',
  heart: 'light',
  hover: 'soft',
  keyPress: 'light',
  notification: 'nudge',
  pop: 'medium',
  radio: 'medium',
  scrollSnap: 'selection',
  select: 'selection',
  star: 'medium',
  success: 'success',
  tabSwitch: 'selection',
  tap: 'light',
  tick: 'selection',
  toggleOff: 'light',
  toggleOn: 'light',
  warning: 'warning',
}

function readFlag(key: string) {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'false') === true
  } catch {
    return false
  }
}

function writeFlag(key: string, value: boolean) {
  localStorage.setItem(key, JSON.stringify(value))
  window.dispatchEvent(new Event(FEEDBACK_CHANGE_EVENT))
}

export const isSoundEnabled = () => readFlag(SOUND_STORAGE_KEY)
export const isHapticsEnabled = () => readFlag(HAPTICS_STORAGE_KEY)
export const setSoundEnabled = (value: boolean) => writeFlag(SOUND_STORAGE_KEY, value)
export const setHapticsEnabled = (value: boolean) => writeFlag(HAPTICS_STORAGE_KEY, value)

export function isSoundName(value: unknown): value is SoundName {
  return typeof value === 'string' && Object.hasOwn(SOUNDS, value)
}

/**
 * Plays `sound` when sound is on and fires its haptic preset when haptics are on. Pass
 * `haptic: false` for open/close sounds, which the sibling plays without a haptic.
 */
export function playFeedback(sound: SoundName, { haptic = true }: { haptic?: boolean } = {}) {
  if (isSoundEnabled()) playSound(SOUNDS[sound])
  if (haptic && isHapticsEnabled()) triggerHaptic(HAPTIC_PRESETS[sound] ?? 'light')
}

/** The `S` shortcut: the toggle sound always plays, as it confirms the change itself. */
export function toggleSound() {
  if (isSoundEnabled()) {
    playSound(SOUNDS.toggleOff)
    setSoundEnabled(false)
  } else {
    setSoundEnabled(true)
    playSound(SOUNDS.toggleOn)
  }
}

/** The `H` shortcut. */
export function toggleHaptics() {
  let enabled = isHapticsEnabled()
  if (!enabled) setHapticsEnabled(true)
  if (isSoundEnabled()) playSound(enabled ? SOUNDS.toggleOff : SOUNDS.toggleOn)
  triggerHaptic('light')
  if (enabled) setHapticsEnabled(false)
}

/**
 * Runs `action` when `key` is pressed without modifiers, like `react-hotkeys-hook` with its
 * defaults: ignored while typing in form fields or editable content, default prevented.
 */
export function onHotkey(key: string, action: () => void, signal: AbortSignal) {
  document.addEventListener(
    'keydown',
    (event) => {
      let target = event.target
      let typing =
        target instanceof HTMLElement &&
        (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
      if (typing || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      if (event.key.toLowerCase() !== key.toLowerCase()) return
      event.preventDefault()
      action()
    },
    { signal },
  )
}

/** Plays the feedback of every click on (or inside) an element with `data-sound`. */
export function installFeedback() {
  document.addEventListener(
    'click',
    (event) => {
      let target = event.target instanceof Element ? event.target.closest('[data-sound]') : null
      let sound = target?.getAttribute('data-sound')
      if (isSoundName(sound)) playFeedback(sound)
    },
    { capture: true },
  )
}
