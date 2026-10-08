import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'input',
  title: 'Input',
  description: 'A text input component for forms and user data entry with built-in styling and accessibility features.',
  usage: {
    imports: `import { Input } from '#app/ui/input.tsx'`,
    code: `<Input />`,
  },
  examples: [
    { name: 'input-demo' },
    { name: 'input-disabled', title: 'Disabled', description: 'Use the `disabled` prop to disable the input. To style the disabled state, add the `data-disabled` attribute to the `Field` component.' },
    { name: 'input-file', title: 'File', description: 'Use the `type="file"` prop to create a file input.' },
    { name: 'input-with-button', title: 'With button' },
    { name: 'input-with-label', title: 'With label' },
    { name: 'input-with-text', title: 'With text' },
  ],
  api: [
    {
      name: 'Input',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
