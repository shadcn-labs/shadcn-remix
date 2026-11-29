import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'label',
  title: 'Label',
  description: 'Renders an accessible label associated with controls.',
  usage: {
    imports: `import { Label } from '#app/ui/label.tsx'`,
    code: `<Label htmlFor="email">Your email address</Label>`,
  },
  examples: [
    { name: 'label-demo' },
    { name: 'field-demo', title: 'Label in Field', description: 'Use Field to group a form control with its FieldLabel, FieldDescription, and FieldError.' },
  ],
  api: [
    {
      name: 'Label',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
