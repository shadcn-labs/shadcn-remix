import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface LabelProps {
  children?: RemixNode
  htmlFor?: string
}

const labelStyles = css({
  display: 'flex',
  alignItems: 'center',
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1,
  cursor: 'default',
  userSelect: 'none',
  '&[data-disabled="true"]': { pointerEvents: 'none', opacity: 0.5 },
})

export function Label(handle: Handle<LabelProps>) {
  return () => {
    let { children, htmlFor } = handle.props

    return (
      <label htmlFor={htmlFor} mix={labelStyles}>
        {children}
      </label>
    )
  }
}
