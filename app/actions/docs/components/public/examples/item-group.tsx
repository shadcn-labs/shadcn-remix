import { css } from 'remix/component'

import { Avatar, AvatarFallback, AvatarImage } from '#app/ui/avatar.tsx'
import { Button } from '#app/ui/button.tsx'
import { PlusIcon } from '#app/ui/icons.tsx'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup as ItemGroupRoot,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from '#app/ui/item.tsx'

const people = [
  { username: 'shadcn', avatar: 'https://github.com/shadcn.png', email: 'shadcn@vercel.com' },
  { username: 'maxleiter', avatar: 'https://github.com/maxleiter.png', email: 'maxleiter@vercel.com' },
  {
    username: 'evilrabbit',
    avatar: 'https://github.com/evilrabbit.png',
    email: 'evilrabbit@vercel.com',
  },
]

const stackStyles = css({
  display: 'flex',
  width: '100%',
  maxWidth: '28rem',
  flexDirection: 'column',
  gap: '1.5rem',
})
const grayscale = css({ filter: 'grayscale(100%)' })
const contentStyles = css({ gap: '0.25rem' })
const roundedFull = css({ borderRadius: '9999px' })

export function ItemGroup() {
  return () => (
    <div mix={stackStyles}>
      <ItemGroupRoot>
        {people.map((person, index) => [
          <Item key={person.username}>
            <ItemMedia>
              <Avatar>
                <AvatarImage src={person.avatar} mix={grayscale} />
                <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent mix={contentStyles}>
              <ItemTitle>{person.username}</ItemTitle>
              <ItemDescription>{person.email}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="ghost" size="icon" mix={roundedFull}>
                <PlusIcon />
              </Button>
            </ItemActions>
          </Item>,
          index !== people.length - 1 && <ItemSeparator key={`${person.username}-separator`} />,
        ])}
      </ItemGroupRoot>
    </div>
  )
}
