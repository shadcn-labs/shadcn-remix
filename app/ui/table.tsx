import { css, type Handle, type Props } from 'remix/component'

const checkboxCell = {
  '&:has([role="checkbox"])': { paddingRight: 0 },
  '& > [role="checkbox"]': { translate: '0 2px' },
}

const containerStyles = css({ position: 'relative', width: '100%', overflowX: 'auto' })

const tableStyles = css({
  width: '100%',
  captionSide: 'bottom',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
})

const tableHeaderStyles = css({ '& tr': { borderBottomWidth: '1px' } })

const tableBodyStyles = css({ '& tr:last-child': { borderWidth: 0 } })

const tableFooterStyles = css({
  borderTopWidth: '1px',
  backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)',
  fontWeight: 500,
  '& > tr:last-child': { borderBottomWidth: 0 },
})

const tableRowStyles = css({
  borderBottomWidth: '1px',
  transitionProperty:
    'color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '150ms',
  '&:hover': { backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)' },
  '&:has([aria-expanded="true"])': {
    backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)',
  },
  '&[data-state="selected"]': { backgroundColor: 'var(--muted)' },
  // TableBody/TableFooter remove the last row's border. Repeated here because this descriptor's
  // cascade layer may come after theirs, where its own border would otherwise win.
  '[data-slot="table-body"] &:last-child': { borderWidth: 0 },
  '[data-slot="table-footer"] > &:last-child': { borderBottomWidth: 0 },
})

const tableHeadStyles = css({
  height: '2.5rem',
  paddingInline: '0.5rem',
  textAlign: 'left',
  verticalAlign: 'middle',
  fontWeight: 500,
  whiteSpace: 'nowrap',
  color: 'var(--foreground)',
  ...checkboxCell,
})

const tableCellStyles = css({
  padding: '0.5rem',
  verticalAlign: 'middle',
  whiteSpace: 'nowrap',
  ...checkboxCell,
})

const tableCaptionStyles = css({
  marginTop: '1rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--muted-foreground)',
})

export function Table(handle: Handle<Props<'table'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return (
      <div data-slot="table-container" mix={containerStyles}>
        <table data-slot="table" {...props} mix={[tableStyles, mix]} />
      </div>
    )
  }
}

export function TableHeader(handle: Handle<Props<'thead'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <thead data-slot="table-header" {...props} mix={[tableHeaderStyles, mix]} />
  }
}

export function TableBody(handle: Handle<Props<'tbody'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <tbody data-slot="table-body" {...props} mix={[tableBodyStyles, mix]} />
  }
}

export function TableFooter(handle: Handle<Props<'tfoot'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <tfoot data-slot="table-footer" {...props} mix={[tableFooterStyles, mix]} />
  }
}

export function TableRow(handle: Handle<Props<'tr'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <tr data-slot="table-row" {...props} mix={[tableRowStyles, mix]} />
  }
}

export function TableHead(handle: Handle<Props<'th'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <th data-slot="table-head" {...props} mix={[tableHeadStyles, mix]} />
  }
}

export function TableCell(handle: Handle<Props<'td'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <td data-slot="table-cell" {...props} mix={[tableCellStyles, mix]} />
  }
}

export function TableCaption(handle: Handle<Props<'caption'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <caption data-slot="table-caption" {...props} mix={[tableCaptionStyles, mix]} />
  }
}
