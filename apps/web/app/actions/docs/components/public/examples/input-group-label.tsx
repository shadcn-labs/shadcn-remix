import { css } from 'remix/component'

import { InfoIcon } from '#app/ui/icons.tsx'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  inputGroupButtonVariants,
} from '#app/ui/input-group.tsx'
import { Label } from '#app/ui/label.tsx'
import { Tooltip, TooltipContent, TooltipTrigger } from '#app/ui/tooltip.tsx'

const gridStyles = css({ display: 'grid', width: '100%', maxWidth: '24rem', gap: '1rem' })
const foregroundStyles = css({ color: 'var(--foreground)' })
const helpButtonStyles = css({ marginLeft: 'auto', borderRadius: '9999px' })

export function InputGroupLabel() {
  return () => (
    <div mix={gridStyles}>
      <InputGroup>
        <InputGroupInput id="email" placeholder="shadcn" />
        <InputGroupAddon>
          <Label htmlFor="email">@</Label>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput id="email-2" placeholder="shadcn@vercel.com" />
        <InputGroupAddon align="block-start">
          <Label htmlFor="email-2" mix={foregroundStyles}>
            Email
          </Label>
          <Tooltip>
            <TooltipTrigger
              aria-label="Help"
              data-slot="button"
              data-size="icon-xs"
              mix={[inputGroupButtonVariants({ variant: 'ghost', size: 'icon-xs' }), helpButtonStyles]}
            >
              <InfoIcon />
            </TooltipTrigger>
            <TooltipContent>
              <p>We&apos;ll use this to send you notifications</p>
            </TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
