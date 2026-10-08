import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'card',
  title: 'Card',
  description: 'Displays a card with header, content, and footer.',
  usage: {
    imports: `import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '#app/ui/card.tsx'`,
    code: `<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
    <CardAction>Card Action</CardAction>
  </CardHeader>
  <CardContent>
    <p>Card Content</p>
  </CardContent>
  <CardFooter>
    <p>Card Footer</p>
  </CardFooter>
</Card>`,
  },
  notes: [
    {
      title: 'Composition',
      body: 'Use the following composition to build a `Card`:',
      code: `Card
├── CardHeader
│   ├── CardTitle
│   ├── CardDescription
│   └── CardAction
├── CardContent
└── CardFooter`,
    },
  ],
  examples: [
    { name: 'card-demo' },
    { name: 'card-with-form', title: 'With Form' },
  ],
  api: [
    { name: 'Card', description: 'The root container for card content.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'CardHeader', description: 'Holds the title, description, and optional action.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'CardTitle', description: 'The card title.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'CardDescription', description: 'Helper text under the title.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'CardAction', description: 'Places content in the top-right of the header (for example, a button or a badge).', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'CardContent', description: 'The main card body.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'CardFooter', description: 'Actions and secondary content at the bottom of the card.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
  ],
} satisfies ComponentDoc
