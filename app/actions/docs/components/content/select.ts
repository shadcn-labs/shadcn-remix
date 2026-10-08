import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'select',
  title: 'Select',
  description: 'Displays a list of options for the user to pick from—triggered by a button.',
  registryDependencies: ['icons', 'popover'],
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/select' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/select#api-reference' },
  ],
  usage: {
    imports: `import { css } from 'remix/component'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#app/ui/select.tsx'`,
    code: `<Select>
  <SelectTrigger mix={css({ width: '180px' })}>
    <SelectValue placeholder="Theme" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectItem value="light">Light</SelectItem>
      <SelectItem value="dark">Dark</SelectItem>
      <SelectItem value="system">System</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`,
  },
  examples: [
    { name: 'select-demo' },
    { name: 'select-scrollable', title: 'Scrollable', description: 'A select with many items that scrolls.' },
  ],
  api: [
    {
      name: 'Select',
      props: [
        { name: 'value', type: 'string' },
        { name: 'defaultValue', type: 'string' },
        { name: 'onValueChange', type: '((value: string) => void)' },
        { name: 'open', type: 'boolean' },
        { name: 'defaultOpen', type: 'boolean' },
        { name: 'onOpenChange', type: '((open: boolean) => void)' },
        { name: 'name', type: 'string' },
        { name: 'disabled', type: 'boolean' },
        { name: 'required', type: 'boolean' },
        { name: 'form', type: 'string' },
        { name: 'autoComplete', type: 'string' },
      ],
    },
    {
      name: 'SelectGroup',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SelectValue',
      props: [
        { name: 'placeholder', type: 'RemixNode' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SelectTrigger',
      props: [
        { name: 'size', type: '"default" | "sm"', default: '"default"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SelectContent',
      props: [
        { name: 'position', type: '"item-aligned" | "popper"', default: '"item-aligned"' },
        { name: 'side', type: 'Side', default: '"bottom"' },
        { name: 'align', type: 'Align', default: '"center"' },
        { name: 'sideOffset', type: 'number', default: '0' },
        { name: 'alignOffset', type: 'number', default: '0' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SelectLabel',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SelectItem',
      props: [
        { name: 'value', type: 'string' },
        { name: 'disabled', type: 'boolean' },
        { name: 'textValue', type: 'string', description: 'Text used for typeahead when the item\'s content is not plain text.' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SelectSeparator',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
