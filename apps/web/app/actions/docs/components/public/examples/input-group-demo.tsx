import { css } from 'remix/component'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '#app/ui/dropdown-menu.tsx'
import { ArrowUpIcon, CheckIcon, InfoIcon, PlusIcon, SearchIcon } from '#app/ui/icons.tsx'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  inputGroupButtonVariants,
} from '#app/ui/input-group.tsx'
import { Separator } from '#app/ui/separator.tsx'
import { Tooltip, TooltipContent, TooltipTrigger } from '#app/ui/tooltip.tsx'

const gridStyles = css({ display: 'grid', width: '100%', maxWidth: '24rem', gap: '1.5rem' })
const srOnly = css({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  borderWidth: 0,
})
const tightInput = css({ paddingLeft: '0.25rem' })
const roundedFull = css({ borderRadius: '9999px' })
const roundedMenu = css({ '--radius': '0.95rem' })
const pushRight = css({ marginLeft: 'auto' })
const separatorStyles = css({ height: '1rem' })
const badgeStyles = css({
  display: 'flex',
  width: '1rem',
  height: '1rem',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '9999px',
  backgroundColor: 'var(--primary)',
  color: 'var(--primary-foreground)',
})
const badgeIconStyles = css({ width: '0.75rem', height: '0.75rem' })

export function InputGroupDemo() {
  return () => (
    <div mix={gridStyles}>
      <InputGroup>
        <InputGroupInput placeholder="Search..." />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="example.com" mix={tightInput} />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <Tooltip>
            <TooltipTrigger
              data-slot="button"
              data-size="icon-xs"
              mix={[inputGroupButtonVariants({ size: 'icon-xs' }), roundedFull]}
            >
              <InfoIcon />
            </TooltipTrigger>
            <TooltipContent>This is content in a tooltip.</TooltipContent>
          </Tooltip>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea placeholder="Ask, Search or Chat..." />
        <InputGroupAddon align="block-end">
          <InputGroupButton variant="outline" size="icon-xs" mix={roundedFull}>
            <PlusIcon />
          </InputGroupButton>
          <DropdownMenu>
            <DropdownMenuTrigger
              data-slot="button"
              data-size="xs"
              mix={inputGroupButtonVariants({ variant: 'ghost' })}
            >
              Auto
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start" mix={roundedMenu}>
              <DropdownMenuItem>Auto</DropdownMenuItem>
              <DropdownMenuItem>Agent</DropdownMenuItem>
              <DropdownMenuItem>Manual</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <InputGroupText mix={pushRight}>52% used</InputGroupText>
          <Separator orientation="vertical" mix={separatorStyles} />
          <InputGroupButton variant="default" size="icon-xs" disabled mix={roundedFull}>
            <ArrowUpIcon />
            <span mix={srOnly}>Send</span>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="@shadcn" />
        <InputGroupAddon align="inline-end">
          <div mix={badgeStyles}>
            <CheckIcon mix={badgeIconStyles} />
          </div>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
