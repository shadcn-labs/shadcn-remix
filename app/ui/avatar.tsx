import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface AvatarProps {
  children?: RemixNode
  size?: 'default' | 'sm' | 'lg'
}

const sizeStyles = {
  default: css({ width: '40px', height: '40px' }),
  sm: css({ width: '32px', height: '32px' }),
  lg: css({ width: '48px', height: '48px' }),
}

const avatarStyles = css({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '50%',
  overflow: 'hidden',
  flexShrink: 0,
  backgroundColor: 'var(--muted)',
  color: 'var(--muted-foreground)',
})

const imageStyles = css({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
})

const fallbackStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%',
  fontSize: '14px',
  fontWeight: 500,
})

export function Avatar(handle: Handle<AvatarProps>) {
  return () => {
    let { size = 'default', children } = handle.props
    return <div mix={[avatarStyles, sizeStyles[size]]}>{children}</div>
  }
}

export function AvatarImage(handle: Handle<{ src?: string; alt?: string }>) {
  return () => {
    let { src, alt } = handle.props
    return <img src={src} alt={alt} mix={imageStyles} />
  }
}

export function AvatarFallback(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { children } = handle.props
    return <span mix={fallbackStyles}>{children}</span>
  }
}

export { avatarStyles, imageStyles as avatarImageStyles, fallbackStyles as avatarFallbackStyles }
