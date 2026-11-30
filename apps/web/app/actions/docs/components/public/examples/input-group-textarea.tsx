import { css } from 'remix/component'

import { CopyIcon, CornerDownLeftIcon, FileCodeIcon, RefreshCwIcon } from '#app/ui/icons.tsx'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from '#app/ui/input-group.tsx'

const gridStyles = css({ display: 'grid', width: '100%', maxWidth: '28rem', gap: '1rem' })
const editorStyles = css({ minHeight: '200px' })
// `className="border-t"` / `"border-b"`; the addon's `[.border-t]:pt-3` rule comes along.
const borderTop = css({ borderTopWidth: '1px', paddingTop: '0.75rem' })
const borderBottom = css({ borderBottomWidth: '1px', paddingBottom: '0.75rem' })
const monoStyles = css({
  fontFamily: 'var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace)',
  fontWeight: 500,
})
const pushRight = css({ marginLeft: 'auto' })

export function InputGroupTextareaExample() {
  return () => (
    <div mix={gridStyles}>
      <InputGroup>
        <InputGroupTextarea
          id="textarea-code-32"
          placeholder="console.log('Hello, world!');"
          mix={editorStyles}
        />
        <InputGroupAddon align="block-end" mix={borderTop}>
          <InputGroupText>Line 1, Column 1</InputGroupText>
          <InputGroupButton size="sm" variant="default" mix={pushRight}>
            Run <CornerDownLeftIcon />
          </InputGroupButton>
        </InputGroupAddon>
        <InputGroupAddon align="block-start" mix={borderBottom}>
          <InputGroupText mix={monoStyles}>
            <FileCodeIcon />
            script.js
          </InputGroupText>
          <InputGroupButton size="icon-xs" mix={pushRight}>
            <RefreshCwIcon />
          </InputGroupButton>
          <InputGroupButton variant="ghost" size="icon-xs">
            <CopyIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
