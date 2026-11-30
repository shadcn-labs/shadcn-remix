import { css } from 'remix/component'

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemHeader as ItemHeaderSlot,
  ItemTitle,
} from '#app/ui/item.tsx'

const models = [
  {
    name: 'v0-1.5-sm',
    description: 'Everyday tasks and UI generation.',
    image:
      'https://images.unsplash.com/photo-1650804068570-7fb2e3dbf888?q=80&w=640&auto=format&fit=crop',
    credit: 'Valeria Reverdo on Unsplash',
  },
  {
    name: 'v0-1.5-lg',
    description: 'Advanced thinking or reasoning.',
    image:
      'https://images.unsplash.com/photo-1610280777472-54133d004c8c?q=80&w=640&auto=format&fit=crop',
    credit: 'Michael Oeser on Unsplash',
  },
  {
    name: 'v0-2.0-mini',
    description: 'Open Source model for everyone.',
    image:
      'https://images.unsplash.com/photo-1602146057681-08560aee8cde?q=80&w=640&auto=format&fit=crop',
    credit: 'Cherry Laithang on Unsplash',
  },
]

const stackStyles = css({
  display: 'flex',
  width: '100%',
  maxWidth: '36rem',
  flexDirection: 'column',
  gap: '1.5rem',
})
const gridStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: '1rem',
})
const imageStyles = css({
  aspectRatio: '1 / 1',
  width: '100%',
  borderRadius: 'calc(var(--radius) - 4px)',
  objectFit: 'cover',
})

export function ItemHeader() {
  return () => (
    <div mix={stackStyles}>
      <ItemGroup mix={gridStyles}>
        {models.map((model) => (
          <Item key={model.name} variant="outline">
            <ItemHeaderSlot>
              <img src={model.image} alt={model.name} width={128} height={128} mix={imageStyles} />
            </ItemHeaderSlot>
            <ItemContent>
              <ItemTitle>{model.name}</ItemTitle>
              <ItemDescription>{model.description}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </div>
  )
}
