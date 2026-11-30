import { css } from 'remix/component'

// Spacing of the shadcn base Card the sibling showcase uses (`registry/bases/stylex/ui/card.tsx`),
// layered over the registry new-york-v4 Card. Give `data-size="sm"` to the Card for the small size.
//
// One mixin per card part: a css() layer sits at its first use, so a mixin shared by CardHeader and
// CardContent would lose to CardContent's base style, which is first used later. Mix each part's
// mixin into every showcase instance of that part, ahead of any per-card override.

export const showcaseCard = css({
  '--card-spacing': '1rem',
  gap: 'var(--card-spacing)',
  paddingBlock: 'var(--card-spacing)',
  '&[data-size="sm"]': { '--card-spacing': '0.75rem' },
  '&:has([data-slot="card-footer"])': { paddingBottom: 0 },
})

export const showcaseCardHeader = css({ gap: '0.25rem', paddingInline: 'var(--card-spacing)' })

export const showcaseCardContent = css({ paddingInline: 'var(--card-spacing)' })

export const showcaseCardFooter = css({
  borderTopWidth: '1px',
  borderBottomLeftRadius: 'calc(var(--radius) - 2px)',
  borderBottomRightRadius: 'calc(var(--radius) - 2px)',
  backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)',
  padding: 'var(--card-spacing)',
})
