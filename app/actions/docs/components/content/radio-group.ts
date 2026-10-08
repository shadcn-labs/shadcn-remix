import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'radio-group',
  title: 'Radio Group',
  description: 'A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time.',
  registryDependencies: ['icons'],
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/radio-group' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/radio-group#api-reference' },
  ],
  usage: {
    imports: `import { css } from 'remix/component'

import { Label } from '#app/ui/label.tsx'
import { RadioGroup, RadioGroupItem } from '#app/ui/radio-group.tsx'`,
    code: `<RadioGroup defaultValue="option-one">
  <div mix={css({ display: 'flex', alignItems: 'center', gap: '0.75rem' })}>
    <RadioGroupItem value="option-one" id="option-one" />
    <Label htmlFor="option-one">Option One</Label>
  </div>
  <div mix={css({ display: 'flex', alignItems: 'center', gap: '0.75rem' })}>
    <RadioGroupItem value="option-two" id="option-two" />
    <Label htmlFor="option-two">Option Two</Label>
  </div>
</RadioGroup>`,
  },
  examples: [
    { name: 'radio-group-demo' },
  ],
  api: [
    {
      name: 'RadioGroup',
      description: 'A set of checkable buttons where no more than one can be checked at a time. Arrow keys move focus between items and check the focused one; only one item is in the tab order.',
      props: [
        { name: 'value', type: 'string', description: 'Controlled value of the checked item.' },
        { name: 'defaultValue', type: 'string', description: 'Initial value of the checked item when uncontrolled.' },
        { name: 'onValueChange', type: '((value: string) => void)' },
        { name: 'name', type: 'string', description: 'Name of the group, submitted with the form along with the checked item\'s value.' },
        { name: 'required', type: 'boolean' },
        { name: 'disabled', type: 'boolean' },
        { name: 'orientation', type: '"horizontal" | "vertical"' },
        { name: 'dir', type: '"rtl" | "ltr"' },
        { name: 'loop', type: 'boolean', description: 'Whether arrow-key navigation wraps from the last item to the first and vice versa.' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'RadioGroupItem',
      props: [
        { name: 'value', type: 'string' },
        { name: 'required', type: 'boolean' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
