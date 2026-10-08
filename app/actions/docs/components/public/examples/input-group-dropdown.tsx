import { css } from 'remix/component'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '#app/ui/dropdown-menu.tsx'
import { ChevronDownIcon, MoreHorizontalIcon } from '#app/ui/icons.tsx'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  inputGroupButtonVariants,
} from '#app/ui/input-group.tsx'

const gridStyles = css({ display: 'grid', width: '100%', maxWidth: '24rem', gap: '1rem' })
const roundedGroup = css({ '--radius': '1rem' })
const roundedMenu = css({ '--radius': '0.95rem' })
const searchInStyles = css({
  paddingRight: '0.375rem',
  fontSize: '0.75rem',
  lineHeight: 'calc(1 / 0.75)',
})
const chevronStyles = css({ width: '0.75rem', height: '0.75rem' })

export function InputGroupDropdown() {
  return () => (
    <div mix={gridStyles}>
      <InputGroup>
        <InputGroupInput placeholder="Enter file name" />
        <InputGroupAddon align="inline-end">
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="More"
              data-slot="button"
              data-size="icon-xs"
              mix={inputGroupButtonVariants({ variant: 'ghost', size: 'icon-xs' })}
            >
              <MoreHorizontalIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Copy path</DropdownMenuItem>
              <DropdownMenuItem>Open location</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup mix={roundedGroup}>
        <InputGroupInput placeholder="Enter search query" />
        <InputGroupAddon align="inline-end">
          <DropdownMenu>
            <DropdownMenuTrigger
              data-slot="button"
              data-size="xs"
              mix={[inputGroupButtonVariants({ variant: 'ghost' }), searchInStyles]}
            >
              Search In... <ChevronDownIcon mix={chevronStyles} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" mix={roundedMenu}>
              <DropdownMenuItem>Documentation</DropdownMenuItem>
              <DropdownMenuItem>Blog Posts</DropdownMenuItem>
              <DropdownMenuItem>Changelog</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
