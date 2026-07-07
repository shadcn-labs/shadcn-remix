import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface AlertProps {
  children?: RemixNode
  variant?: 'default' | 'destructive'
}

const variantStyles = {
  default: css({
    backgroundColor: 'var(--background)',
    color: 'var(--foreground)',
    border: '1px solid var(--border)',
  }),
  destructive: css({
    backgroundColor: 'transparent',
    color: 'var(--destructive)',
    border: '1px solid var(--destructive)',
  }),
}

const alertStyles = css({
  position: 'relative',
  width: '100%',
  borderRadius: 'var(--radius)',
  padding: '16px',
  fontSize: '14px',
  lineHeight: 1.5,
  '& a': { textDecoration: 'underline', textUnderlineOffset: '4px', '&:hover': { color: 'var(--foreground)' } },
})

const titleStyles = css({
  fontWeight: 500,
  marginBottom: '4px',
  lineHeight: 1.3,
  '&:not(:first-child)': { marginTop: '8px' },
})

const descriptionStyles = css({
  color: 'var(--muted-foreground)',
  '&:not(:first-child)': { marginTop: '4px' },
  '& a': { textDecoration: 'underline', textUnderlineOffset: '4px', '&:hover': { color: 'var(--foreground)' } },
})

const actionStyles = css({
  display: 'flex',
  justifyContent: 'flex-end',
  marginTop: '8px',
  '&:empty': { display: 'none' },
})

export function Alert(handle: Handle<AlertProps>) {
  return () => {
    let { variant = 'default', children } = handle.props

    return (
      <div role="alert" mix={[alertStyles, variantStyles[variant]]}>
        {children}
      </div>
    )
  }
}

export function AlertTitle(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { children } = handle.props
    return <h5 mix={titleStyles}>{children}</h5>
  }
}

export function AlertDescription(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { children } = handle.props
    return <div mix={descriptionStyles}>{children}</div>
  }
}

export function AlertAction(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { children } = handle.props
    return <div mix={actionStyles}>{children}</div>
  }
}

export { alertStyles, variantStyles as alertVariantStyles, titleStyles as alertTitleStyles, descriptionStyles as alertDescriptionStyles }
