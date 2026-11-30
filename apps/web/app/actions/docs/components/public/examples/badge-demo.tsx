import { css } from 'remix/component'

import { Badge } from '#app/ui/badge.tsx'
import { BadgeCheckIcon } from '#app/ui/icons.tsx'

const row = css({ display: 'flex', width: '100%', flexWrap: 'wrap', gap: '0.5rem' })

const counter = css({
  height: '1.25rem',
  minWidth: '1.25rem',
  borderRadius: '9999px',
  paddingInline: '0.25rem',
  fontFamily: 'var(--font-mono)',
  fontVariantNumeric: 'tabular-nums',
})

export function BadgeDemo() {
  return () => (
    <div mix={css({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' })}>
      <div mix={row}>
        <Badge>Badge</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="outline">Outline</Badge>
      </div>
      <div mix={row}>
        <Badge
          variant="secondary"
          mix={css({
            backgroundColor: 'oklch(62.3% 0.214 259.815)',
            color: 'white',
            '.dark &': { backgroundColor: 'oklch(54.6% 0.245 262.881)' },
          })}
        >
          <BadgeCheckIcon />
          Verified
        </Badge>
        <Badge mix={counter}>8</Badge>
        <Badge mix={counter} variant="destructive">
          99
        </Badge>
        <Badge mix={counter} variant="outline">
          20+
        </Badge>
      </div>
    </div>
  )
}
