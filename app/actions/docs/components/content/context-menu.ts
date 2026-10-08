import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'context-menu',
  title: 'Context Menu',
  description: 'Displays a menu of actions triggered by a right click.',
  dependencies: ['@remix-run/ui'],
  registryDependencies: ['icons'],
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/context-menu' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/context-menu#api-reference' },
  ],
  usage: {
    imports: `import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from '#app/ui/context-menu.tsx'`,
    code: `<ContextMenu>
  <ContextMenuTrigger>Right click here</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Profile</ContextMenuItem>
    <ContextMenuItem>Billing</ContextMenuItem>
    <ContextMenuItem>Team</ContextMenuItem>
    <ContextMenuItem>Subscription</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
  },
  examples: [
    { name: 'context-menu-demo' },
  ],
  api: [
    {
      name: 'ContextMenu',
      props: [
        { name: 'onOpenChange', type: '((open: boolean) => void)', description: 'Called when the menu opens or closes.' },
      ],
    },
    {
      name: 'ContextMenuPortal',
      description: 'Radix portals menu content; here content renders in the top layer (`popover`) instead.',
      props: [
      ],
    },
    {
      name: 'ContextMenuTrigger',
      description: 'The area that opens the menu on right click (or the ContextMenu key / Shift+F10 while focused). The menu opens at the pointer position.',
      props: [
        { name: 'disabled', type: 'boolean', default: 'false' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ContextMenuContent',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ContextMenuGroup',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ContextMenuItem',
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
      name: 'ContextMenuCheckboxItem',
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
      name: 'ContextMenuRadioGroup',
      props: [
        { name: 'value', type: 'string' },
        { name: 'onValueChange', type: '((value: string) => void)' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ContextMenuRadioItem',
      props: [
        { name: 'value', type: 'string' },
        { name: 'disabled', type: 'boolean', default: 'false' },
        { name: 'textValue', type: 'string' },
        { name: 'onSelect', type: '((event: MenuSelectEvent) => void)' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ContextMenuLabel',
      props: [
        { name: 'inset', type: 'boolean' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ContextMenuSeparator',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ContextMenuShortcut',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ContextMenuSub',
      props: [
        { name: 'open', type: 'boolean', description: 'Controlled open state.' },
        { name: 'defaultOpen', type: 'boolean', description: 'Open on first render when uncontrolled.' },
        { name: 'onOpenChange', type: '((open: boolean) => void)', description: 'Called when the menu opens or closes.' },
      ],
    },
    {
      name: 'ContextMenuSubTrigger',
      props: [
        { name: 'inset', type: 'boolean' },
        { name: 'disabled', type: 'boolean', default: 'false' },
        { name: 'textValue', type: 'string' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ContextMenuSubContent',
      props: [
        { name: 'sideOffset', type: 'number', default: '0' },
        { name: 'alignOffset', type: 'number', default: '0' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
