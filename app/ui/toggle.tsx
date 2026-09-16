import type { Handle, RemixNode } from 'remix/ui'
import { css, on } from 'remix/ui'

export interface ToggleProps {
  children?: RemixNode
  pressed?: boolean
  defaultPressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  disabled?: boolean
  size?: 'default' | 'sm' | 'lg'
  variant?: 'default' | 'outline'
}

const variantStyles = {
  default: css({
    backgroundColor: 'transparent',
    color: 'var(--muted-foreground)',
    '&:hover': { backgroundColor: 'var(--muted)', color: 'var(--foreground)' },
    '&[data-state="on"]': { backgroundColor: 'var(--muted)', color: 'var(--foreground)' },
  }),
  outline: css({
    border: '1px solid var(--border)',
    backgroundColor: 'transparent',
    color: 'var(--muted-foreground)',
    '&:hover': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
    '&[data-state="on"]': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
  }),
}

const sizeStyles = {
  default: css({ height: '36px', padding: '0 12px', fontSize: '14px' }),
  sm: css({ height: '32px', padding: '0 10px', fontSize: '13px' }),
  lg: css({ height: '40px', padding: '0 16px', fontSize: '15px' }),
}

const toggleStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'var(--radius)',
  fontWeight: 500,
  cursor: 'pointer',
  border: 'none',
  outline: 'none',
  transition: 'background-color 150ms ease, color 150ms ease',
  '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '& svg': { width: '16px', height: '16px' },
})

export function Toggle(handle: Handle<ToggleProps>) {
  let internalPressed = handle.props.defaultPressed ?? handle.props.pressed ?? false
  return () => {
    let { pressed, disabled, size = 'default', variant = 'default', children } = handle.props
    let currentPressed = pressed ?? internalPressed
    return (
      <button
        type="button"
        aria-pressed={currentPressed}
        data-state={currentPressed ? 'on' : 'off'}
        disabled={disabled}
        mix={[
          toggleStyles,
          variantStyles[variant],
          sizeStyles[size],
          on('click', () => {
            let nextPressed = !currentPressed
            if (handle.props.pressed === undefined) {
              internalPressed = nextPressed
              void handle.update()
            }
            handle.props.onPressedChange?.(nextPressed)
          }),
        ]}
      >
        {children}
      </button>
    )
  }
}

export { toggleStyles, variantStyles as toggleVariantStyles, sizeStyles as toggleSizeStyles }
