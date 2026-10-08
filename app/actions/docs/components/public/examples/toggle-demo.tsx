import { css } from 'remix/component'

import { BookmarkIcon } from '#app/ui/icons.tsx'
import { Toggle } from '#app/ui/toggle.tsx'

export function ToggleDemo() {
  return () => (
    <Toggle
      aria-label="Toggle bookmark"
      size="sm"
      variant="outline"
      mix={css({
        '&[data-state="on"]': { backgroundColor: 'transparent' },
        '&[data-state="on"] > svg': {
          fill: 'oklch(62.3% 0.214 259.815)',
          stroke: 'oklch(62.3% 0.214 259.815)',
        },
      })}
    >
      <BookmarkIcon />
      Bookmark
    </Toggle>
  )
}
