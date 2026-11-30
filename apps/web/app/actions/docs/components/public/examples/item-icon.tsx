import { css } from 'remix/component'

import { Button } from '#app/ui/button.tsx'
import { ShieldAlertIcon } from '#app/ui/icons.tsx'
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
  maxWidth: '32rem',
  flexDirection: 'column',
  gap: '1.5rem',
})

export function ItemIcon() {
  return () => (
    <div mix={stackStyles}>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <ShieldAlertIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Security Alert</ItemTitle>
          <ItemDescription>New login detected from unknown device.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Review
          </Button>
        </ItemActions>
      </Item>
    </div>
  )
}
