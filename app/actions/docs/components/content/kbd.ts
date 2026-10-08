import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'kbd',
  title: 'Kbd',
  description: 'Used to display textual user input from keyboard.',
  usage: {
    imports: `import { Kbd } from '#app/ui/kbd.tsx'`,
    code: `<Kbd>Ctrl</Kbd>`,
  },
  examples: [
    { name: 'kbd-demo' },
    { name: 'kbd-group', title: 'Group', description: 'Use the `KbdGroup` component to group keyboard keys together.' },
    { name: 'kbd-button', title: 'Button', description: 'Use the `Kbd` component inside a `Button` component to display a keyboard key inside a button.' },
    { name: 'kbd-input-group', title: 'Input Group', description: 'You can use the `Kbd` component inside a `InputGroupAddon` component to display a keyboard key inside an input group.' },
  ],
  api: [
    {
      name: 'Kbd',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'KbdGroup',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
