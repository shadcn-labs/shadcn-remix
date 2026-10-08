import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'input-group',
  title: 'Input Group',
  description: 'Add addons, buttons, and helper content to inputs.',
  registryDependencies: ['button', 'input', 'textarea'],
  usage: {
    imports: `import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from '#app/ui/input-group.tsx'`,
    code: `<InputGroup>
  <InputGroupInput placeholder="Search..." />
  <InputGroupAddon>
    <SearchIcon />
  </InputGroupAddon>
</InputGroup>`,
  },
  examples: [
    { name: 'input-group-demo' },
    { name: 'input-group-icon', title: 'Icon', description: 'styleName="radix-nova"' },
    { name: 'input-group-text', title: 'Text', description: 'styleName="radix-nova"' },
    { name: 'input-group-button', title: 'Button', description: 'styleName="radix-nova"' },
    { name: 'input-group-dropdown', title: 'Dropdown', description: 'styleName="radix-nova"' },
    { name: 'input-group-spinner', title: 'Spinner', description: 'styleName="radix-nova"' },
    { name: 'input-group-textarea', title: 'Textarea', description: 'styleName="radix-nova"' },
    { name: 'input-group-custom', title: 'Custom Input', description: 'Add the `data-slot="input-group-control"` attribute to your custom input for automatic focus state handling. Here\'s an example of a custom resizable textarea from a third-party library.' },
    { name: 'input-group-label', title: 'Label' },
    { name: 'input-group-tooltip', title: 'Tooltip' },
  ],
  api: [
    {
      name: 'InputGroup',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'InputGroupAddon',
      props: [
        { name: 'align', type: 'InputGroupAddonAlign', default: '"inline-start"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'InputGroupButton',
      props: [
        { name: 'size', type: 'InputGroupButtonSize', default: '"xs"' },
        { name: 'variant', type: 'ButtonVariant', default: '"ghost"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'InputGroupText',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'InputGroupInput',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'InputGroupTextarea',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
