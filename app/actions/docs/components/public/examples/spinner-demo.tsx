import { css } from 'remix/component'

import { Item, ItemContent, ItemMedia, ItemTitle } from '#app/ui/item.tsx'
import { Spinner } from '#app/ui/spinner.tsx'

export function SpinnerDemo() {
  return () => (
    <div
      mix={css({
        display: 'flex',
        width: '100%',
        maxWidth: '20rem',
        flexDirection: 'column',
        gap: '1rem',
        '--radius': '1rem',
      })}
    >
      <Item variant="muted">
        <ItemMedia>
          <Spinner />
        </ItemMedia>
        <ItemContent>
          <ItemTitle
            mix={css({
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitBoxOrient: 'vertical',
              WebkitLineClamp: '1',
            })}
          >
            Processing payment...
          </ItemTitle>
        </ItemContent>
        <ItemContent mix={css({ flex: 'none', justifyContent: 'flex-end' })}>
          <span
            mix={css({
              fontSize: '0.875rem',
              lineHeight: 'calc(1.25 / 0.875)',
              fontVariantNumeric: 'tabular-nums',
            })}
          >
            $100.00
          </span>
        </ItemContent>
      </Item>
    </div>
  )
}
