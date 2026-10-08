import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'textarea',
  title: 'Textarea',
  description: 'Displays a form textarea or a component that looks like a textarea.',
  usage: {
    imports: `import { Textarea } from '#app/ui/textarea.tsx'`,
    code: `<Textarea />`,
  },
  examples: [
    { name: 'textarea-demo' },
    { name: 'textarea-disabled', title: 'Disabled', description: 'Use the `disabled` prop to disable the textarea. To style the disabled state, add the `data-disabled` attribute to the `Field` component.' },
    { name: 'textarea-with-button', title: 'With button' },
    { name: 'textarea-with-label', title: 'With label' },
    { name: 'textarea-with-text', title: 'With text' },
  ],
  api: [
    {
      name: 'Textarea',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
