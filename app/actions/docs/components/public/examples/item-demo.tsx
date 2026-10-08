import { css } from 'remix/component'

import { Button } from '#app/ui/button.tsx'
import { BadgeCheckIcon, ChevronRightIcon } from '#app/ui/icons.tsx'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '#app/ui/item.tsx'

const stackStyles = css({
  display: 'flex',
  width: '100%',
  maxWidth: '28rem',
  flexDirection: 'column',
  gap: '1.5rem',
})
const size5 = css({ width: '1.25rem', height: '1.25rem' })
const size4 = css({ width: '1rem', height: '1rem' })

export function ItemDemo() {
  return () => (
    <div mix={stackStyles}>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Basic Item</ItemTitle>
          <ItemDescription>A simple item with title and description.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">
            Action
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm" href="#">
        <ItemMedia>
          <BadgeCheckIcon mix={size5} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Your profile has been verified.</ItemTitle>
        </ItemContent>
        <ItemActions>
          <ChevronRightIcon mix={size4} />
        </ItemActions>
      </Item>
    </div>
  )
}
