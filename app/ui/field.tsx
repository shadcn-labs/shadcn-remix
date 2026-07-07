import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface FieldProps {
  children?: RemixNode
  label?: string
  description?: string
  error?: string
  htmlFor?: string
}

const fieldStyles = css({
  display: 'grid',
  gap: '6px',
})

const labelFieldStyles = css({
  fontSize: '14px',
  fontWeight: 500,
  lineHeight: 1,
  color: 'var(--foreground)',
})

const descriptionStyles = css({
  fontSize: '13px',
  color: 'var(--muted-foreground)',
  lineHeight: 1.4,
})

const errorStyles = css({
  fontSize: '13px',
  color: 'var(--destructive)',
  lineHeight: 1.4,
})

export function Field(handle: Handle<FieldProps>) {
  return () => {
    let { children, label, description, error, htmlFor } = handle.props

    return (
      <div mix={fieldStyles}>
        {label && (
          <label htmlFor={htmlFor} mix={labelFieldStyles}>
            {label}
          </label>
        )}
        {children}
        {description && <p mix={descriptionStyles}>{description}</p>}
        {error && <p mix={errorStyles}>{error}</p>}
      </div>
    )
  }
}
