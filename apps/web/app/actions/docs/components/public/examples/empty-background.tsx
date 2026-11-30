import { css } from 'remix/component'

import { Button } from '#app/ui/button.tsx'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '#app/ui/empty.tsx'
import { BellIcon, RefreshCcwIcon } from '#app/ui/icons.tsx'

const backgroundStyles = css({
  height: '100%',
  backgroundImage:
    'linear-gradient(to bottom in oklab, color-mix(in oklab, var(--muted) 50%, transparent) 30%, var(--background) 100%)',
})

export function EmptyBackground() {
  return () => (
    <Empty mix={backgroundStyles}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BellIcon />
        </EmptyMedia>
        <EmptyTitle>No Notifications</EmptyTitle>
        <EmptyDescription>
          You&apos;re all caught up. New notifications will appear here.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          <RefreshCcwIcon />
          Refresh
        </Button>
      </EmptyContent>
    </Empty>
  )
}
