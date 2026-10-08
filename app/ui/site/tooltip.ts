import { anchor, type AnchorOptions } from '@remix-run/ui/anchor'
import { createMixin, on } from 'remix/component'

// The surface is created imperatively, so its styles are inline declarations rather than css().
const surfaceStyle = [
  'margin: 0',
  'z-index: 50',
  'width: fit-content',
  'border: 0',
  'border-radius: calc(var(--radius) - 2px)',
  'background-color: var(--foreground)',
  'color: var(--background)',
  'padding: 0.375rem 0.75rem',
  'font-family: var(--font-sans)',
  'font-size: 0.75rem',
  'line-height: calc(1 / 0.75)',
  'text-wrap: balance',
  'overflow: visible',
  'pointer-events: none',
  'animation: enter 150ms',
  '--tw-enter-opacity: 0',
  '--tw-enter-scale: 0.95',
].join(';')

const arrowStyle = [
  'position: absolute',
  'left: calc(50% - 5px)',
  'bottom: -4px',
  'width: 10px',
  'height: 10px',
  'border-radius: 2px',
  'background-color: var(--foreground)',
  'transform: rotate(45deg)',
].join(';')

/**
 * shadcn `Tooltip` (no delay, side top) for docs chrome: shows `label` above the host on hover and
 * keyboard focus. The surface is a top-layer `[popover]` so it escapes overflow clipping.
 */
export const tooltip = createMixin<HTMLElement, [label: string, options?: AnchorOptions]>(
  (handle) => {
    let label = ''
    let options: AnchorOptions = {}
    let surface: HTMLElement | null = null
    let text: HTMLElement | null = null
    let cleanup = () => {}

    function show(target: HTMLElement) {
      if (surface || !label) return
      surface = document.createElement('div')
      surface.setAttribute('popover', 'manual')
      surface.setAttribute('role', 'tooltip')
      surface.style.cssText = surfaceStyle
      text = document.createElement('span')
      text.textContent = label
      let tip = document.createElement('span')
      tip.style.cssText = arrowStyle
      surface.append(text, tip)
      document.body.append(surface)
      surface.showPopover()
      cleanup = anchor(surface, target, { placement: 'top', offset: 6, ...options })
    }

    function hide() {
      cleanup()
      cleanup = () => {}
      surface?.remove()
      surface = null
      text = null
    }

    handle.signal.addEventListener('abort', hide)

    return (nextLabel, nextOptions = {}) => {
      label = nextLabel
      options = nextOptions
      if (text) text.textContent = label
      return [
        on('pointerenter', (event) => {
          if (event.pointerType !== 'touch') show(event.currentTarget)
        }),
        on('pointerleave', hide),
        on('focus', (event) => {
          if (event.currentTarget.matches(':focus-visible')) show(event.currentTarget)
        }),
        on('blur', hide),
        on('keydown', (event) => {
          if (event.key === 'Escape') hide()
        }),
      ]
    }
  },
)
