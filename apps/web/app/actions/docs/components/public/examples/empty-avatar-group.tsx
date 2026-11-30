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
import { PlusIcon } from '#app/ui/icons.tsx'

const groupStyles = css({
  display: 'flex',
  '& > :not(:last-child)': { marginInlineEnd: '-0.5rem' },
})
// `*:data-[slot=avatar]:size-12 ring-2 ring-background grayscale`, applied to each avatar so it
// layers after the avatar's own styles.
const avatarStyles = css({
  width: '3rem',
  height: '3rem',
  boxShadow: '0 0 0 2px var(--background)',
  filter: 'grayscale(100%)',
})

export function EmptyAvatarGroup() {
  return () => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <div mix={groupStyles}>
            <Avatar mix={avatarStyles}>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar mix={avatarStyles}>
              <AvatarImage src="https://github.com/maxleiter.png" alt="@maxleiter" />
              <AvatarFallback>LR</AvatarFallback>
            </Avatar>
            <Avatar mix={avatarStyles}>
              <AvatarImage src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </div>
        </EmptyMedia>
        <EmptyTitle>No Team Members</EmptyTitle>
        <EmptyDescription>Invite your team to collaborate on this project.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">
          <PlusIcon />
          Invite Members
        </Button>
      </EmptyContent>
    </Empty>
  )
}
