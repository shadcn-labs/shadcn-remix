import type { Handle, RemixNode } from 'remix/ui'
import { css, type MixValue } from 'remix/ui'
import button from 'remix/ui/button'

export interface ButtonProps {
  children?: RemixNode
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  click?: MixValue<HTMLButtonElement>
}

const variantStyles = {
  default: css({
    backgroundColor: 'var(--primary)',
    color: 'var(--primary-foreground)',
    '&:hover': { opacity: 0.9 },
  }),
  secondary: css({
    backgroundColor: 'var(--secondary)',
    color: 'var(--secondary-foreground)',
    '&:hover': { backgroundColor: 'var(--secondary)', opacity: 0.8 },
  }),
  destructive: css({
    backgroundColor: 'var(--destructive)',
    color: 'var(--destructive-foreground)',
    '&:hover': { opacity: 0.9 },
  }),
  outline: css({
    border: '1px solid var(--border)',
    backgroundColor: 'transparent',
    color: 'var(--foreground)',
    '&:hover': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
  }),
  ghost: css({
    backgroundColor: 'transparent',
    color: 'var(--foreground)',
    '&:hover': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
  }),
  link: css({
    color: 'var(--primary)',
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
    '&:hover': { opacity: 0.7 },
  }),
}

const sizeStyles = {
  default: css({ height: '40px', padding: '10px 16px', fontSize: '14px' }),
  sm: css({ height: '36px', padding: '8px 12px', fontSize: '13px', borderRadius: 'var(--radius)' }),
  lg: css({ height: '44px', padding: '12px 24px', fontSize: '15px' }),
  icon: css({ height: '40px', width: '40px', padding: '0' }),
}

const baseButton = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  whiteSpace: 'nowrap',
  borderRadius: 'var(--radius)',
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'background-color 150ms ease, opacity 150ms ease',
  outline: 'none',
  border: 'none',
  '&:disabled': { pointerEvents: 'none', opacity: 0.5 },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '& svg': { pointerEvents: 'none', width: '16px', height: '16px', flexShrink: 0 },
})

export function Button(handle: Handle<ButtonProps>) {
  return () => {
    let { variant = 'default', size = 'default', children, disabled, type = 'button', click } = handle.props

    return (
      <button
        type={type}
        disabled={disabled}
        mix={[baseButton, variantStyles[variant], sizeStyles[size], click]}
      >
        {children}
      </button>
    )
  }
}
