import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

const tableStyles = css({
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: '14px',
  captionSide: 'bottom',
})

const headerStyles = css({
  borderBottom: '1px solid var(--border)',
})

const bodyStyles = css({
  '& > tr': { borderBottom: '1px solid var(--border)' },
  '& > tr:last-child': { borderBottom: 'none' },
})

const footerStyles = css({
  borderTop: '1px solid var(--border)',
  fontWeight: 500,
})

const rowStyles = css({
  borderBottom: '1px solid var(--border)',
  transition: 'background-color 150ms ease',
  '&:hover': { backgroundColor: 'var(--muted)' },
  '&:last-child': { borderBottom: 'none' },
})

const headStyles = css({
  height: '44px',
  padding: '0 16px',
  textAlign: 'left',
  verticalAlign: 'middle',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
  '&:not([align])': { textAlign: 'left' },
})

const cellStyles = css({
  padding: '12px 16px',
  verticalAlign: 'middle',
  '&:not([align])': { textAlign: 'left' },
})

const captionStyles = css({
  marginTop: '16px',
  fontSize: '13px',
  color: 'var(--muted-foreground)',
})

export function Table(handle: Handle<{ children?: RemixNode }>) {
  return () => (
    <div style={{ width: '100%', overflow: 'auto' }}>
      <table mix={tableStyles}>{handle.props.children}</table>
    </div>
  )
}

export function TableHeader(handle: Handle<{ children?: RemixNode }>) {
  return () => <thead mix={headerStyles}>{handle.props.children}</thead>
}

export function TableBody(handle: Handle<{ children?: RemixNode }>) {
  return () => <tbody mix={bodyStyles}>{handle.props.children}</tbody>
}

export function TableFooter(handle: Handle<{ children?: RemixNode }>) {
  return () => <tfoot mix={footerStyles}>{handle.props.children}</tfoot>
}

export function TableRow(handle: Handle<{ children?: RemixNode }>) {
  return () => <tr mix={rowStyles}>{handle.props.children}</tr>
}

export function TableHead(handle: Handle<{ children?: RemixNode; align?: 'left' | 'center' | 'right' }>) {
  return () => <th mix={headStyles}>{handle.props.children}</th>
}

export function TableCell(handle: Handle<{ children?: RemixNode; align?: 'left' | 'center' | 'right' }>) {
  return () => <td mix={cellStyles}>{handle.props.children}</td>
}

export function TableCaption(handle: Handle<{ children?: RemixNode }>) {
  return () => <caption mix={captionStyles}>{handle.props.children}</caption>
}

export { tableStyles, headerStyles as tableHeaderStyles, bodyStyles as tableBodyStyles, rowStyles as tableRowStyles, headStyles as tableHeadStyles, cellStyles as tableCellStyles }
