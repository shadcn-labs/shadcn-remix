import { css } from 'remix/component'

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from '#app/ui/item.tsx'

const music = [
  { title: 'Midnight City Lights', artist: 'Neon Dreams', album: 'Electric Nights', duration: '3:45' },
  {
    title: 'Coffee Shop Conversations',
    artist: 'The Morning Brew',
    album: 'Urban Stories',
    duration: '4:05',
  },
  { title: 'Digital Rain', artist: 'Cyber Symphony', album: 'Binary Beats', duration: '3:30' },
]

const stackStyles = css({
  display: 'flex',
  width: '100%',
  maxWidth: '28rem',
  flexDirection: 'column',
  gap: '1.5rem',
})
const groupStyles = css({ gap: '1rem' })
const imageStyles = css({ objectFit: 'cover', filter: 'grayscale(100%)' })
const titleStyles = css({
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: '1',
})
const mutedStyles = css({ color: 'var(--muted-foreground)' })
const durationStyles = css({ flex: 'none', textAlign: 'center' })

export function ItemImage() {
  return () => (
    <div mix={stackStyles}>
      <ItemGroup mix={groupStyles}>
        {music.map((song) => (
          <Item key={song.title} variant="outline" href="#" role="listitem">
            <ItemMedia variant="image">
              <img
                src={`https://avatar.vercel.sh/${song.title}`}
                alt={song.title}
                width={32}
                height={32}
                mix={imageStyles}
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle mix={titleStyles}>
                {song.title} - <span mix={mutedStyles}>{song.album}</span>
              </ItemTitle>
              <ItemDescription>{song.artist}</ItemDescription>
            </ItemContent>
            <ItemContent mix={durationStyles}>
              <ItemDescription>{song.duration}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </div>
  )
}
