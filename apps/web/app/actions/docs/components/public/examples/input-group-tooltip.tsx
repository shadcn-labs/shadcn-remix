import { css } from 'remix/component'

import { HelpCircleIcon, InfoIcon } from '#app/ui/icons.tsx'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  inputGroupButtonVariants,
} from '#app/ui/input-group.tsx'
import { Tooltip, TooltipContent, TooltipTrigger } from '#app/ui/tooltip.tsx'

const gridStyles = css({ display: 'grid', width: '100%', maxWidth: '24rem', gap: '1rem' })

export function InputGroupTooltip() {
  return () => (
    <div mix={gridStyles}>
      <InputGroup>
        <InputGroupInput placeholder="Enter password" type="password" />
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger
              aria-label="Info"
              data-slot="button"
              data-size="icon-xs"
              mix={inputGroupButtonVariants({ variant: 'ghost', size: 'icon-xs' })}
            >
              <InfoIcon />
            </TooltipTrigger>
            <TooltipContent>
              <p>Password must be at least 8 characters</p>
            </TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="Your email address" />
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger
              aria-label="Help"
              data-slot="button"
              data-size="icon-xs"
              mix={inputGroupButtonVariants({ variant: 'ghost', size: 'icon-xs' })}
            >
              <HelpCircleIcon />
            </TooltipTrigger>
            <TooltipContent>
              <p>We&apos;ll use this to send you notifications</p>
            </TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="Enter API key" />
        <InputGroupAddon>
          <Tooltip>
            <TooltipTrigger
              aria-label="Help"
              data-slot="button"
              data-size="icon-xs"
              mix={inputGroupButtonVariants({ variant: 'ghost', size: 'icon-xs' })}
            >
              <HelpCircleIcon />
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>Click for help with API keys</p>
            </TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
