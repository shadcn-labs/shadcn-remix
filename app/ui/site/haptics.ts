/**
 * Haptic feedback, ported from `web-haptics` 0.0.6 (the library shadcn-cssinjs uses): the
 * Vibration API where it exists, otherwise (iOS Safari) clicks on a hidden `<input switch>`, whose
 * toggle the system answers with a tick.
 */

type Vibration = { duration: number; intensity: number; delay?: number }

const PRESETS = {
  success: [{ duration: 30, intensity: 0.5 }, { delay: 60, duration: 40, intensity: 1 }],
  warning: [{ duration: 40, intensity: 0.8 }, { delay: 100, duration: 40, intensity: 0.6 }],
  error: [
    { duration: 40, intensity: 0.9 },
    { delay: 40, duration: 40, intensity: 0.9 },
    { delay: 40, duration: 40, intensity: 0.9 },
  ],
  light: [{ duration: 15, intensity: 0.4 }],
  medium: [{ duration: 25, intensity: 0.7 }],
  heavy: [{ duration: 35, intensity: 1 }],
  soft: [{ duration: 40, intensity: 0.5 }],
  rigid: [{ duration: 10, intensity: 1 }],
  selection: [{ duration: 8, intensity: 0.3 }],
  nudge: [{ duration: 80, intensity: 0.8 }, { delay: 80, duration: 50, intensity: 0.3 }],
} satisfies Record<string, Vibration[]>

export type HapticPreset = keyof typeof PRESETS

/** Shortest and longest gap between switch clicks, scaled by intensity. */
const MIN_CLICK_INTERVAL = 16
const CLICK_INTERVAL_RANGE = 184
/** PWM period (ms) used to approximate intensity with `navigator.vibrate`. */
const PWM_PERIOD = 20

/** Splits a vibration into on/off pulses so lower intensities feel weaker. */
function pulses(duration: number, intensity: number): number[] {
  if (intensity >= 1) return [duration]
  if (intensity <= 0) return []
  let on = Math.max(1, Math.round(PWM_PERIOD * intensity))
  let off = PWM_PERIOD - on
  let result: number[] = []
  let remaining = duration
  for (; remaining >= PWM_PERIOD; remaining -= PWM_PERIOD) result.push(on, off)
  if (remaining > 0) {
    let tail = Math.max(1, Math.round(remaining * intensity))
    result.push(tail)
    if (remaining - tail > 0) result.push(remaining - tail)
  }
  return result
}

/** `navigator.vibrate` pattern: alternating vibrate/pause durations. */
function vibratePattern(vibrations: readonly Vibration[]): number[] {
  let pattern: number[] = []
  let endsWithPause = () => pattern.length > 0 && pattern.length % 2 === 0
  for (let vibration of vibrations) {
    let intensity = Math.max(0, Math.min(1, vibration.intensity))
    let delay = vibration.delay ?? 0
    if (delay > 0) {
      if (endsWithPause()) pattern[pattern.length - 1]! += delay
      else {
        if (pattern.length === 0) pattern.push(0)
        pattern.push(delay)
      }
    }
    let on = pulses(vibration.duration, intensity)
    if (on.length === 0) {
      if (endsWithPause()) pattern[pattern.length - 1]! += vibration.duration
      else if (vibration.duration > 0) pattern.push(0, vibration.duration)
      continue
    }
    pattern.push(...on)
  }
  return pattern
}

let label: HTMLLabelElement | null = null
let frame: number | null = null

function hiddenSwitch() {
  if (label) return label
  label = document.createElement('label')
  label.htmlFor = 'web-haptics'
  label.style.display = 'none'
  let input = document.createElement('input')
  input.type = 'checkbox'
  input.id = 'web-haptics'
  input.setAttribute('switch', '')
  input.style.display = 'none'
  label.append(input)
  document.body.append(label)
  return label
}

/** Replays the pattern as switch clicks, spaced closer together for stronger vibrations. */
function playOnSwitch(vibrations: readonly Vibration[]) {
  if (frame !== null) cancelAnimationFrame(frame)
  let target = hiddenSwitch()
  let segments: Array<{ end: number; intensity: number | null }> = []
  let total = 0
  for (let vibration of vibrations) {
    if (vibration.delay) segments.push({ end: (total += vibration.delay), intensity: null })
    segments.push({ end: (total += vibration.duration), intensity: Math.max(0, Math.min(1, vibration.intensity)) })
  }
  let clicked = (vibrations[0]?.delay ?? 0) === 0
  if (clicked) target.click()
  let start = 0
  let lastClick = -1
  let tick = (now: number) => {
    if (start === 0) start = now
    let elapsed = now - start
    if (elapsed >= total) {
      frame = null
      return
    }
    let segment = segments.find((s) => elapsed < s.end) ?? segments[0]!
    if (segment.intensity !== null) {
      if (lastClick === -1) {
        lastClick = now
        if (!clicked) {
          target.click()
          clicked = true
        }
      } else if (now - lastClick >= MIN_CLICK_INTERVAL + (1 - segment.intensity) * CLICK_INTERVAL_RANGE) {
        target.click()
        lastClick = now
      }
    }
    frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
}

export function triggerHaptic(preset: HapticPreset) {
  let vibrations = PRESETS[preset]
  if (typeof navigator.vibrate === 'function') navigator.vibrate(vibratePattern(vibrations))
  else playOnSwitch(vibrations)
}
