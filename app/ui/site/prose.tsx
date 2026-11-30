import { css, type Handle, type Props, type RemixNode } from 'remix/component'

import { inlineCode, proseLink } from './styles.ts'

// Docs prose, translated from the shadcn/pdfcn `mdx-components.tsx` classes.

/** `heading text` → `heading-text`, the slug rule used for TOC anchors. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replaceAll(/[`'?]/g, '')
    .replaceAll(/[^a-z0-9]+/g, '-')
    .replaceAll(/^-|-$/g, '')
}

const h2Styles = css({
  marginTop: '2.5rem',
  scrollMarginTop: '7rem',
  fontSize: '1.25rem',
  lineHeight: 'calc(1.75 / 1.25)',
  fontWeight: 500,
  letterSpacing: '-0.025em',
  '&:first-child': { marginTop: 0 },
  '@media (min-width: 64rem)': { marginTop: '3rem' },
  '& + p': { marginTop: '1rem !important' },
  '& + h3': { marginTop: '1.5rem !important' },
  '& + [data-slot="steps"]': { marginTop: '0 !important' },
})

const h3Styles = css({
  marginTop: '3rem',
  scrollMarginTop: '7rem',
  fontSize: '1.125rem',
  lineHeight: 'calc(1.75 / 1.125)',
  fontWeight: 500,
  letterSpacing: '-0.025em',
  '& + p': { marginTop: '1rem !important' },
})

export function H2(handle: Handle<{ children: string }>) {
  return () => (
    <h2 id={slugify(handle.props.children)} mix={h2Styles}>
      {handle.props.children}
    </h2>
  )
}

export function H3(handle: Handle<{ children: string }>) {
  return () => (
    <h3 id={slugify(handle.props.children)} mix={h3Styles}>
      {handle.props.children}
    </h3>
  )
}

const pStyles = css({ lineHeight: 1.625, '&:not(:first-child)': { marginTop: '1.5rem' } })

/** A paragraph whose string children may contain `inline code` and [links](https://…). */
export function P(handle: Handle<Props<'p'>>) {
  return () => {
    let { children, mix, ...props } = handle.props
    return (
      <p {...props} mix={[pStyles, mix]}>
        {typeof children === 'string' ? <InlineText text={children} /> : children}
      </p>
    )
  }
}

/** Renders `inline code` spans and [label](href) links inside plain text. */
export function InlineText(handle: Handle<{ text: string }>) {
  return () => {
    let parts: RemixNode[] = []
    let pattern = /`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g
    let last = 0
    let { text } = handle.props
    for (let match of text.matchAll(pattern)) {
      if (match.index > last) parts.push(text.slice(last, match.index))
      if (match[1] === undefined) {
        let external = /^https?:/.test(match[3])
        parts.push(
          <a href={match[3]} mix={proseLink} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
            {match[2]}
          </a>,
        )
      } else {
        parts.push(<code mix={inlineCode}>{match[1]}</code>)
      }
      last = match.index + match[0].length
    }
    if (last < text.length) parts.push(text.slice(last))
    return parts
  }
}

export const listStyles = css({
  marginBlock: '1.5rem',
  marginLeft: '1.5rem',
  listStyleType: 'disc',
  '& > li': { marginTop: '0.5rem' },
})

export const orderedListStyles = css({
  marginBlock: '1.5rem',
  marginLeft: '1.5rem',
  listStyleType: 'decimal',
  '& > li': { marginTop: '0.5rem' },
})

const stepsStyles = css({
  counterReset: 'step',
  '@media (min-width: 48rem)': { marginLeft: '1rem', borderLeftWidth: '1px', paddingLeft: '2rem' },
  '&:first-child': { marginTop: 0 },
})

const stepStyles = css({
  marginTop: '2rem',
  scrollMarginTop: '8rem',
  fontSize: '1.125rem',
  lineHeight: 'calc(1.75 / 1.125)',
  fontWeight: 500,
  letterSpacing: '-0.025em',
  counterIncrement: 'step',
  '&::before': {
    content: 'counter(step)',
    marginRight: '0.5rem',
    display: 'inline-flex',
    width: '1.5rem',
    height: '1.5rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '9999px',
    borderColor: 'var(--background)',
    backgroundColor: 'var(--muted)',
    textAlign: 'center',
    textIndent: '-1px',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.875rem',
    lineHeight: 'calc(1.25 / 0.875)',
    fontWeight: 500,
    '@media (min-width: 48rem)': {
      position: 'absolute',
      marginTop: '-4px',
      marginLeft: '-50px',
      width: '2.25rem',
      height: '2.25rem',
      borderWidth: '4px',
    },
  },
  '[data-slot="steps"] > &:first-child': { marginTop: 0 },
  '& + p': { marginTop: '0.5rem !important' },
})

export function Steps(handle: Handle<{ children?: RemixNode }>) {
  return () => (
    <div data-slot="steps" mix={stepsStyles}>
      {handle.props.children}
    </div>
  )
}

export function Step(handle: Handle<{ children?: RemixNode }>) {
  return () => <h3 mix={stepStyles}>{handle.props.children}</h3>
}

const tableWrapStyles = css({
  marginBlock: '1.5rem',
  width: '100%',
  overflowY: 'auto',
  borderRadius: 'calc(var(--radius) + 4px)',
  borderWidth: '1px',
  scrollbarWidth: 'none',
})

const tableStyles = css({
  position: 'relative',
  width: '100%',
  overflow: 'hidden',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  '& tr': { margin: 0, borderBottomWidth: '1px' },
  '& tbody tr:last-child': { borderBottomWidth: 0 },
  '& th': { paddingInline: '1rem', paddingBlock: '0.5rem', textAlign: 'left', fontWeight: 700 },
  '& td': { paddingInline: '1rem', paddingBlock: '0.5rem', textAlign: 'left' },
  '& td:first-child, & td:nth-child(2)': { whiteSpace: 'nowrap' },
})

export function Table(handle: Handle<{ head: string[]; rows: RemixNode[][] }>) {
  return () => (
    <div mix={tableWrapStyles}>
      <table mix={tableStyles}>
        <thead>
          <tr>
            {handle.props.head.map((cell) => (
              <th>{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {handle.props.rows.map((row) => (
            <tr>
              {row.map((cell) => (
                <td>{typeof cell === 'string' ? <InlineText text={cell} /> : cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
