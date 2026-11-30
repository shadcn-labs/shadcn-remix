import { css } from 'remix/component'

import { Avatar, AvatarFallback, AvatarImage } from '#app/ui/avatar.tsx'
import { buttonVariants } from '#app/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '#app/ui/dropdown-menu.tsx'
import { ChevronDownIcon } from '#app/ui/icons.tsx'
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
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

const containerStyles = css({
  display: 'flex',
  minHeight: '16rem',
  width: '100%',
  maxWidth: '28rem',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1.5rem',
})
const triggerStyles = css({ width: 'fit-content' })
const contentStyles = css({ width: '18rem', '--radius': '0.65rem' })
const menuItemStyles = css({ padding: 0 })
const itemStyles = css({ width: '100%', padding: '0.5rem' })
const avatarStyles = css({ width: '2rem', height: '2rem' })
const grayscale = css({ filter: 'grayscale(100%)' })
const itemContentStyles = css({ gap: '0.125rem' })

export function ItemDropdown() {
  return () => (
    <div mix={containerStyles}>
      <DropdownMenu>
        <DropdownMenuTrigger
          mix={[buttonVariants({ variant: 'outline', size: 'sm' }), triggerStyles]}
        >
          Select <ChevronDownIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent mix={contentStyles} align="end">
          {people.map((person) => (
            <DropdownMenuItem key={person.username} mix={menuItemStyles}>
              <Item size="sm" mix={itemStyles}>
                <ItemMedia>
                  <Avatar mix={avatarStyles}>
                    <AvatarImage src={person.avatar} mix={grayscale} />
                    <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
                  </Avatar>
                </ItemMedia>
                <ItemContent mix={itemContentStyles}>
                  <ItemTitle>{person.username}</ItemTitle>
                  <ItemDescription>{person.email}</ItemDescription>
                </ItemContent>
              </Item>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
