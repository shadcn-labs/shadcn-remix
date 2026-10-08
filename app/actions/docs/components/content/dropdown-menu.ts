import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'dropdown-menu',
  title: 'Dropdown Menu',
  description: 'Displays a menu to the user — such as a set of actions or functions — triggered by a button.',
  dependencies: ['@remix-run/ui'],
  registryDependencies: ['icons'],
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/dropdown-menu' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/dropdown-menu#api-reference' },
  ],
  usage: {
    imports: `import { buttonVariants } from '#app/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#app/ui/dropdown-menu.tsx'`,
    code: `<DropdownMenu>
  <DropdownMenuTrigger mix={buttonVariants({ variant: 'outline' })}>Open</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuLabel>My Account</DropdownMenuLabel>
      <DropdownMenuItem>Profile</DropdownMenuItem>
      <DropdownMenuItem>Billing</DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuItem>Team</DropdownMenuItem>
      <DropdownMenuItem>Subscription</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`,
  },
  examples: [
    { name: 'dropdown-menu-demo' },
    { name: 'dropdown-menu-checkboxes', title: 'Checkboxes', description: 'Use `DropdownMenuCheckboxItem` for toggles.' },
    { name: 'dropdown-menu-radio-group', title: 'Radio Group', description: 'Use `DropdownMenuRadioGroup` for exclusive choices.' },
    { name: 'dropdown-menu-dialog', title: 'Dialog' },
  ],
  api: [
    {
      name: 'DropdownMenu',
      props: [
        { name: 'open', type: 'boolean', description: 'Controlled open state.' },
        { name: 'defaultOpen', type: 'boolean', description: 'Open on first render when uncontrolled.' },
        { name: 'onOpenChange', type: '((open: boolean) => void)', description: 'Called when the menu opens or closes.' },
      ],
    },
    {
      name: 'DropdownMenuPortal',
      description: 'Radix portals menu content; here content renders in the top layer (`popover`) instead.',
      props: [
      ],
    },
    {
      name: 'DropdownMenuTrigger',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DropdownMenuContent',
      props: [
        { name: 'side', type: 'Side', default: '"bottom"' },
        { name: 'align', type: 'Align', default: '"center"' },
        { name: 'sideOffset', type: 'number', default: '4' },
        { name: 'alignOffset', type: 'number', default: '0' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DropdownMenuGroup',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DropdownMenuItem',
      props: [
        { name: 'inset', type: 'boolean' },
        { name: 'variant', type: '"default" | "destructive"', default: '"default"' },
        { name: 'disabled', type: 'boolean', default: 'false' },
        { name: 'textValue', type: 'string', description: 'Text used for typeahead; defaults to the item\'s text content.' },
        { name: 'onSelect', type: '((event: MenuSelectEvent) => void)', description: 'Called when the item is selected (click, Enter or Space). The menu then closes.' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DropdownMenuCheckboxItem',
      props: [
        { name: 'checked', type: 'boolean | "indeterminate"', default: 'false' },
        { name: 'onCheckedChange', type: '((checked: boolean) => void)' },
        { name: 'disabled', type: 'boolean', default: 'false' },
        { name: 'textValue', type: 'string' },
        { name: 'onSelect', type: '((event: MenuSelectEvent) => void)' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DropdownMenuRadioGroup',
      props: [
        { name: 'value', type: 'string' },
        { name: 'onValueChange', type: '((value: string) => void)' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DropdownMenuRadioItem',
      props: [
        { name: 'value', type: 'string' },
        { name: 'disabled', type: 'boolean', default: 'false' },
        { name: 'textValue', type: 'string' },
        { name: 'onSelect', type: '((event: MenuSelectEvent) => void)' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DropdownMenuLabel',
      props: [
        { name: 'inset', type: 'boolean' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DropdownMenuSeparator',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DropdownMenuShortcut',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DropdownMenuSub',
      props: [
        { name: 'open', type: 'boolean', description: 'Controlled open state.' },
        { name: 'defaultOpen', type: 'boolean', description: 'Open on first render when uncontrolled.' },
        { name: 'onOpenChange', type: '((open: boolean) => void)', description: 'Called when the menu opens or closes.' },
      ],
    },
    {
      name: 'DropdownMenuSubTrigger',
      props: [
        { name: 'inset', type: 'boolean' },
        { name: 'disabled', type: 'boolean', default: 'false' },
        { name: 'textValue', type: 'string' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DropdownMenuSubContent',
      props: [
        { name: 'sideOffset', type: 'number', default: '0' },
        { name: 'alignOffset', type: 'number', default: '0' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
