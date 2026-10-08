import { css } from 'remix/component'

import { Avatar, AvatarFallback, AvatarImage } from '#app/ui/avatar.tsx'
import { Button } from '#app/ui/button.tsx'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '#app/ui/empty.tsx'

const avatarStyles = css({ width: '3rem', height: '3rem' })
const grayscale = css({ filter: 'grayscale(100%)' })

export function EmptyAvatar() {
  return () => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="default">
          <Avatar mix={avatarStyles}>
            <AvatarImage src="https://github.com/shadcn.png" mix={grayscale} />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>User Offline</EmptyTitle>
        <EmptyDescription>
          This user is currently offline. You can leave a message to notify them or try again later.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Leave Message</Button>
      </EmptyContent>
    </Empty>
  )
}
