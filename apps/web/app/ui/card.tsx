import { css, type Handle, type Props } from 'remix/component'

const cardStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
  borderRadius: 'calc(var(--radius) + 4px)',
  borderWidth: '1px',
  backgroundColor: 'var(--card)',
  paddingBlock: '1.5rem',
  color: 'var(--card-foreground)',
  '--tw-shadow': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  boxShadow: 'var(--tw-ring-shadow), var(--tw-shadow)',
})

const cardHeaderStyles = css({
  containerType: 'inline-size',
  containerName: 'card-header',
  display: 'grid',
  gridAutoRows: 'min-content',
  gridTemplateRows: 'auto auto',
  alignItems: 'start',
  gap: '0.5rem',
  paddingInline: '1.5rem',
  '&:has([data-slot="card-action"])': { gridTemplateColumns: '1fr auto' },
})

const cardTitleStyles = css({ lineHeight: 1, fontWeight: 600 })

const cardDescriptionStyles = css({
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--muted-foreground)',
})

const cardActionStyles = css({
  gridColumnStart: '2',
  gridRow: 'span 2 / span 2',
  gridRowStart: '1',
  alignSelf: 'start',
  justifySelf: 'end',
})

const cardContentStyles = css({ paddingInline: '1.5rem' })

const cardFooterStyles = css({
  display: 'flex',
  alignItems: 'center',
  paddingInline: '1.5rem',
})

export function Card(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="card" {...props} mix={[cardStyles, mix]} />
  }
}

export function CardHeader(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="card-header" {...props} mix={[cardHeaderStyles, mix]} />
  }
}

export function CardTitle(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="card-title" {...props} mix={[cardTitleStyles, mix]} />
  }
}

export function CardDescription(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="card-description" {...props} mix={[cardDescriptionStyles, mix]} />
  }
}

export function CardAction(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="card-action" {...props} mix={[cardActionStyles, mix]} />
  }
}

export function CardContent(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="card-content" {...props} mix={[cardContentStyles, mix]} />
  }
}

export function CardFooter(handle: Handle<Props<'div'>>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="card-footer" {...props} mix={[cardFooterStyles, mix]} />
  }
}
