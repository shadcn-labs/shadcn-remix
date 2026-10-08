import { css } from 'remix/component'

import { Avatar, AvatarFallback, AvatarImage } from '#app/ui/avatar.tsx'
import { buttonVariants } from '#app/ui/button.tsx'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '#app/ui/hover-card.tsx'

export function HoverCardDemo() {
  return () => (
    <HoverCard>
      <HoverCardTrigger
        href="https://nextjs.org"
        data-slot="button"
        mix={buttonVariants({ variant: 'link' })}
      >
        @nextjs
      </HoverCardTrigger>
      <HoverCardContent mix={css({ width: '20rem' })}>
        <div mix={css({ display: 'flex', justifyContent: 'space-between', gap: '1rem' })}>
          <Avatar>
            <AvatarImage src="https://github.com/vercel.png" />
            <AvatarFallback>VC</AvatarFallback>
          </Avatar>
          <div mix={css({ '& > :not(:last-child)': { marginBlockEnd: '0.25rem' } })}>
            <h4 mix={css({ fontSize: '0.875rem', lineHeight: 'calc(1.25 / 0.875)', fontWeight: 600 })}>
              @nextjs
            </h4>
            <p mix={css({ fontSize: '0.875rem', lineHeight: 'calc(1.25 / 0.875)' })}>
              The React Framework – created and maintained by @vercel.
            </p>
            <div
              mix={css({
                fontSize: '0.75rem',
                lineHeight: 'calc(1 / 0.75)',
                color: 'var(--muted-foreground)',
              })}
            >
              Joined December 2021
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
