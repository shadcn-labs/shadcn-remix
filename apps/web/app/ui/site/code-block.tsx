import { css, unsafeHTML, type Handle, type MixValue } from 'remix/component'

import { CopyButton } from './copy-button.tsx'
import { TsIcon } from './brand-icons.tsx'

/** shadcn's `[data-rehype-pretty-code-figure]`. */
export const codeFigureStyles = css({
  position: 'relative',
  marginTop: '1.5rem',
  marginInline: '-0.25rem',
  overflow: 'hidden',
  borderRadius: 'var(--radius)',
  backgroundColor: 'var(--code)',
  color: 'var(--code-foreground)',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  outlineStyle: 'none',
  '&:first-child': { marginTop: 0 },
})

const titleStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  borderBottom: '1px solid color-mix(in oklab, var(--border) 30%, transparent)',
  paddingBlock: '0.625rem',
  paddingInline: '1rem',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.875rem',
  color: 'var(--code-foreground)',
  '& svg': { width: '1rem', height: '1rem', opacity: 0.7 },
})

const titledCopyStyles = css({ '& [data-slot="copy-button"]': { top: '0.375rem !important' } })

export interface CodeBlockProps {
  /** Raw source, copied by the copy button. */
  code: string
  /** shiki HTML for `code` (see `app/actions/docs/highlight.ts`). */
  html: string
  /** File name shown in a caption bar, e.g. `app/ui/button.tsx`. */
  title?: string
  /** Hide the copy button (e.g. for previews of a longer source). */
  copy?: boolean
  mix?: MixValue<HTMLElement>
}

export function CodeBlock(handle: Handle<CodeBlockProps>) {
  return () => {
    let { code, html, title, copy = true, mix } = handle.props
    return (
      <figure data-slot="code-block" mix={[codeFigureStyles, title ? titledCopyStyles : null, mix]}>
        {title ? (
          <figcaption mix={titleStyles}>
            <TsIcon />
            {title}
          </figcaption>
        ) : null}
        {copy ? <CopyButton value={code} /> : null}
        <div innerHTML={unsafeHTML(html)} />
      </figure>
    )
  }
}
