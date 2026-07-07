import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface EmptyProps {
  title?: string
  description?: string
  icon?: RemixNode
  children?: RemixNode
}

const emptyStyles = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '48px 24px',
  textAlign: 'center',
})

const iconStyles = css({
  width: '48px',
  height: '48px',
  marginBottom: '16px',
  color: 'var(--muted-foreground)',
  opacity: 0.5,
})

const titleStyles = css({
  fontSize: '16px',
  fontWeight: 500,
  color: 'var(--foreground)',
  marginBottom: '8px',
})

const descriptionStyles = css({
  fontSize: '14px',
  color: 'var(--muted-foreground)',
  maxWidth: '400px',
  lineHeight: 1.5,
})

const actionStyles = css({
  marginTop: '16px',
})

export function Empty(handle: Handle<EmptyProps>) {
  return () => {
    let { title, description, icon, children } = handle.props

    return (
      <div mix={emptyStyles}>
        {icon && <div mix={iconStyles}>{icon}</div>}
        {title && <h3 mix={titleStyles}>{title}</h3>}
        {description && <p mix={descriptionStyles}>{description}</p>}
        {children && <div mix={actionStyles}>{children}</div>}
      </div>
    )
  }
}

export { emptyStyles, iconStyles as emptyIconStyles, titleStyles as emptyTitleStyles, descriptionStyles as emptyDescriptionStyles }
