import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface CardProps {
  children?: RemixNode
  size?: 'default' | 'sm'
}

const cardStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '0',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--card)',
  color: 'var(--card-foreground)',
  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
})

const headerStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  padding: '24px 24px 0',
})

const titleStyles = css({
  fontSize: '18px',
  fontWeight: 600,
  lineHeight: 1.3,
  color: 'var(--foreground)',
  margin: 0,
})

const descriptionStyles = css({
  fontSize: '14px',
  color: 'var(--muted-foreground)',
  margin: 0,
})

const contentStyles = css({
  padding: '24px',
})

const footerStyles = css({
  display: 'flex',
  alignItems: 'center',
  padding: '0 24px 24px',
  gap: '8px',
})

const actionStyles = css({
  display: 'flex',
  alignItems: 'center',
  marginLeft: 'auto',
})

export function Card(handle: Handle<CardProps>) {
  return () => {
    let { children } = handle.props
    return <div mix={cardStyles}>{children}</div>
  }
}

export function CardHeader(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { children } = handle.props
    return <div mix={headerStyles}>{children}</div>
  }
}

export function CardTitle(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { children } = handle.props
    return <h3 mix={titleStyles}>{children}</h3>
  }
}

export function CardDescription(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { children } = handle.props
    return <p mix={descriptionStyles}>{children}</p>
  }
}

export function CardContent(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { children } = handle.props
    return <div mix={contentStyles}>{children}</div>
  }
}

export function CardFooter(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { children } = handle.props
    return <div mix={footerStyles}>{children}</div>
  }
}

export function CardAction(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { children } = handle.props
    return <div mix={actionStyles}>{children}</div>
  }
}

export { cardStyles, headerStyles, titleStyles, descriptionStyles, contentStyles, footerStyles, actionStyles }
