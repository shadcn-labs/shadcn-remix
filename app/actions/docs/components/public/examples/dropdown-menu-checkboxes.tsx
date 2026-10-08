import { css, type Handle } from 'remix/component'

import { buttonVariants } from '#app/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#app/ui/dropdown-menu.tsx'

export function DropdownMenuCheckboxes(handle: Handle) {
  let showStatusBar = true
  let showActivityBar = false
  let showPanel = false

  return () => (
    <DropdownMenu>
      <DropdownMenuTrigger mix={buttonVariants({ variant: 'outline' })}>Open</DropdownMenuTrigger>
      <DropdownMenuContent mix={w56}>
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem
          checked={showStatusBar}
          onCheckedChange={(checked) => {
            showStatusBar = checked
            handle.update()
          }}
        >
          Status Bar
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={showActivityBar}
          onCheckedChange={(checked) => {
            showActivityBar = checked
            handle.update()
          }}
          disabled
        >
          Activity Bar
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={showPanel}
          onCheckedChange={(checked) => {
            showPanel = checked
            handle.update()
          }}
        >
          Panel
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const w56 = css({ width: '14rem' })
