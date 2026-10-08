import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'spinner',
  title: 'Spinner',
  description: 'An indicator that can be used to show a loading state.',
  registryDependencies: ['icons'],
  usage: {
    imports: `import { Spinner } from '#app/ui/spinner.tsx'`,
    code: `<Spinner />`,
  },
  examples: [
    { name: 'spinner-demo' },
    { name: 'spinner-custom', title: 'Customization', description: 'You can replace the default spinner icon with any other icon by editing the `Spinner` component.' },
    { name: 'spinner-size', title: 'Size', description: 'Use the `size-*` utility class to change the size of the spinner.' },
    { name: 'spinner-button', title: 'Button', description: 'Add a spinner to a button to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.' },
    { name: 'spinner-badge', title: 'Badge', description: 'Add a spinner to a badge to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.' },
    { name: 'spinner-input-group', title: 'Input Group' },
    { name: 'spinner-empty', title: 'Empty' },
    { name: 'spinner-basic', title: 'Basic' },
    { name: 'spinner-color', title: 'Color' },
    { name: 'spinner-item', title: 'Item' },
  ],
  api: [
    {
      name: 'Spinner',
      description: 'shadcn\'s `size-4 animate-spin`. The default 16px size is the SVG\'s `width`/`height` attributes, so parent rules such as Badge\'s `[&>svg]:size-3` and any `mix` size win over it, exactly like Tailwind specificity does for `size-4`. The `size-4` class keeps the spinner out of `[class*="size-"]` icon-sizing rules (Button, Empty, Item…), as in shadcn.',
      props: [
        { name: 'size', type: 'string | number' },
        { name: 'strokeWidth', type: 'string | number' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
