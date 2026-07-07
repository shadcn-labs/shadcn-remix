import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

const kbdStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '20px',
  minWidth: '20px',
  padding: '0 4px',
  borderRadius: '4px',
  fontSize: '11px',
  fontWeight: 500,
  fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
  backgroundColor: 'var(--muted)',
  color: 'var(--muted-foreground)',
  border: '1px solid var(--border)',
  whiteSpace: 'nowrap',
})

export function Kbd(handle: Handle<{ children?: RemixNode }>) {
  return () => <kbd mix={kbdStyles}>{handle.props.children}</kbd>
}

export { kbdStyles }
