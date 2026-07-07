import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface BadgeProps {
  children?: RemixNode
  variant?: 'default' | 'secondary' | 'destructive' | 'outline'
}

const variantStyles = {
  default: css({
    backgroundColor: 'var(--primary)',
    color: 'var(--primary-foreground)',
    border: '1px solid transparent',
  }),
  secondary: css({
    backgroundColor: 'var(--secondary)',
    color: 'var(--secondary-foreground)',
    border: '1px solid transparent',
  }),
  destructive: css({
    backgroundColor: 'var(--destructive)',
    color: 'var(--destructive-foreground)',
    border: '1px solid transparent',
  }),
  outline: css({
    backgroundColor: 'transparent',
    color: 'var(--foreground)',
    border: '1px solid var(--border)',
  }),
}

const badgeStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  whiteSpace: 'nowrap',
  borderRadius: '9999px',
  padding: '2px 10px',
  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.4,
  transition: 'background-color 150ms ease',
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '& svg': { width: '12px', height: '12px', marginRight: '4px' },
})

export function Badge(handle: Handle<BadgeProps>) {
  return () => {
    let { variant = 'default', children } = handle.props

    return (
      <span mix={[badgeStyles, variantStyles[variant]]}>
        {children}
      </span>
    )
  }
}

export { badgeStyles, variantStyles as badgeVariantStyles }
