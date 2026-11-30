import { css } from 'remix/component'

import { BookmarkIcon, HeartIcon, StarIcon } from '#app/ui/icons.tsx'
import { ToggleGroup, ToggleGroupItem } from '#app/ui/toggle-group.tsx'

function filledWhenOn(color: string) {
  return css({
    '&[data-state="on"]': { backgroundColor: 'transparent' },
    '&[data-state="on"] > svg': { fill: color, stroke: color },
  })
}

const star = filledWhenOn('oklch(79.5% 0.184 86.047)')
const heart = filledWhenOn('oklch(63.7% 0.237 25.331)')
const bookmark = filledWhenOn('oklch(62.3% 0.214 259.815)')

export function ToggleGroupSpacing() {
  return () => (
    <ToggleGroup type="multiple" variant="outline" spacing={2} size="sm">
      <ToggleGroupItem value="star" aria-label="Toggle star" mix={star}>
        <StarIcon />
        Star
      </ToggleGroupItem>
      <ToggleGroupItem value="heart" aria-label="Toggle heart" mix={heart}>
        <HeartIcon />
        Heart
      </ToggleGroupItem>
      <ToggleGroupItem value="bookmark" aria-label="Toggle bookmark" mix={bookmark}>
        <BookmarkIcon />
        Bookmark
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
