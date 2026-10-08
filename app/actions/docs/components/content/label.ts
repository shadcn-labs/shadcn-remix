import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'label',
  title: 'Label',
  description: 'Renders an accessible label associated with controls.',
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/label' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/label#api-reference' },
  ],
  usage: {
    imports: `import { Label } from '#app/ui/label.tsx'`,
    code: `<Label htmlFor="email">Your email address</Label>`,
  },
  examples: [
    { name: 'label-demo' },
    { name: 'field-demo', title: 'Label in Field', description: 'For form fields, use the [Field](/docs/components/radix/field) component which includes built-in `FieldLabel`, `FieldDescription`, and `FieldError` components. <FieldLabel htmlFor="email">Your email address</FieldLabel> <Input id="email" />' },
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
