import { clientEntry, css, on, type Handle } from 'remix/component'

import { buttonVariants, type ButtonSize } from '../button.tsx'
import { CheckIcon, CopyIcon } from '../icons.tsx'
import { srOnly } from './styles.ts'
import { tooltip } from './tooltip.ts'

/** Writes `value` to the clipboard, falling back to `execCommand` where the async API is blocked. */
export async function copyText(value: string): Promise<boolean> {
  if (!value) return false
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    let textArea = document.createElement('textarea')
    textArea.value = value
    textArea.setAttribute('readonly', '')
    textArea.style.cssText = 'position:fixed;opacity:0;pointer-events:none'
    document.body.append(textArea)
    textArea.select()
    let copied = false
    try {
      copied = document.execCommand('copy')
    } catch {
      // Unsupported or blocked: report that nothing was copied.
    }
    textArea.remove()
    return copied
  }
}

export type CopyButtonAppearance = 'code' | 'command' | 'page' | 'prompt'

export interface CopyButtonProps {
  /** Text to copy. */
  value: string
  /** Where the button sits; selects pdfcn's placement and sizing for that spot. */
  appearance?: CopyButtonAppearance
  /** Visible label after the icon (Copy Page). */
  label?: string
}

const appearanceStyles = {
  code: css({
    position: 'absolute',
    top: '0.75rem',
    right: '0.5rem',
    zIndex: 10,
    width: '1.75rem',
    height: '1.75rem',
    backgroundColor: 'var(--code)',
    '&:hover, &:focus-visible': { opacity: 1 },
  }),
  command: css({
    position: 'absolute',
    top: '0.25rem',
    right: '0.5rem',
    zIndex: 10,
    width: '1.75rem',
    height: '1.75rem',
    backgroundColor: 'var(--code)',
    opacity: 0.7,
    '&:hover, &:focus-visible': { opacity: 1 },
  }),
  prompt: css({
    color: 'var(--muted-foreground)',
    fontSize: '0.75rem',
    '&:hover': { color: 'var(--foreground)' },
  }),
  page: css({
    boxShadow: 'none',
    '@media (min-width: 48rem)': { height: '1.75rem', fontSize: '0.8rem' },
  }),
}

const iconSwap = css({
  display: 'inline-flex',
  animation: 'enter 150ms ease-out',
  '--tw-enter-opacity': 0,
  '--tw-enter-scale': 0.8,
})

export const CopyButton = clientEntry(import.meta.url, function CopyButton(handle: Handle<CopyButtonProps>) {
  let copied = false
  let resetTimer: number | undefined

  handle.signal.addEventListener('abort', () => clearTimeout(resetTimer))

  async function copy() {
    if (!(await copyText(handle.props.value))) return
    copied = true
    handle.update()
    clearTimeout(resetTimer)
    resetTimer = window.setTimeout(() => {
      copied = false
      handle.update()
    }, 1000)
  }

  return () => {
    let { appearance = 'code', label } = handle.props
    let isPage = appearance === 'page'
    let isPrompt = appearance === 'prompt'
    let size: ButtonSize = 'icon'
    if (isPrompt) size = 'xs'
    else if (label) size = 'sm'
    return (
      <button
        type="button"
        data-slot="copy-button"
        data-sound="copy"
        mix={[
          buttonVariants({
            variant: isPage ? 'secondary' : 'ghost',
            size,
          }),
          appearanceStyles[appearance],
          isPage || isPrompt ? undefined : tooltip(copied ? 'Copied' : 'Copy to Clipboard'),
          on('click', copy),
        ]}
      >
        <span mix={srOnly}>Copy</span>
        {copied ? (
          <span key="done" mix={iconSwap}>
            <CheckIcon strokeWidth={3} />
          </span>
        ) : (
          <span key="idle" mix={iconSwap}>
            <CopyIcon />
          </span>
        )}
        {label}
      </button>
    )
  }
})
