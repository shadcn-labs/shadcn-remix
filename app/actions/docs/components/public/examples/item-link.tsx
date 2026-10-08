import { css } from 'remix/component'

import { ChevronRightIcon, ExternalLinkIcon } from '#app/ui/icons.tsx'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from '#app/ui/item.tsx'

const stackStyles = css({
  display: 'flex',
  width: '100%',
  maxWidth: '28rem',
  flexDirection: 'column',
  gap: '1rem',
})
const size4 = css({ width: '1rem', height: '1rem' })

export function ItemLink() {
  return () => (
    <div mix={stackStyles}>
      <Item href="#">
        <ItemContent>
          <ItemTitle>Visit our documentation</ItemTitle>
          <ItemDescription>Learn how to get started with our components.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <ChevronRightIcon mix={size4} />
        </ItemActions>
      </Item>
      <Item variant="outline" href="#" target="_blank" rel="noopener noreferrer">
        <ItemContent>
          <ItemTitle>External resource</ItemTitle>
          <ItemDescription>Opens in a new tab with security attributes.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <ExternalLinkIcon mix={size4} />
        </ItemActions>
      </Item>
    </div>
  )
}
