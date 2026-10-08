import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'empty',
  title: 'Empty',
  description: 'Use the Empty component to display an empty state.',
  usage: {
    imports: `import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '#app/ui/empty.tsx'`,
    code: `<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon">
      <Icon />
    </EmptyMedia>
    <EmptyTitle>No data</EmptyTitle>
    <EmptyDescription>No data found</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button>Add data</Button>
  </EmptyContent>
</Empty>`,
  },
  examples: [
    { name: 'empty-demo' },
    { name: 'empty-outline', title: 'Outline', description: 'Use the `border` utility class to create an outline empty state.' },
    { name: 'empty-background', title: 'Background', description: 'Use the `bg-*` and `bg-gradient-*` utilities to add a background to the empty state.' },
    { name: 'empty-avatar', title: 'Avatar', description: 'Use the `EmptyMedia` component to display an avatar in the empty state.' },
    { name: 'empty-avatar-group', title: 'Avatar Group', description: 'Use the `EmptyMedia` component to display an avatar group in the empty state.' },
    { name: 'empty-input-group', title: 'InputGroup', description: 'You can add an `InputGroup` component to the `EmptyContent` component.' },
    { name: 'empty-icon', title: 'Icon' },
  ],
  api: [
    {
      name: 'Empty',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'EmptyHeader',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'EmptyMedia',
      props: [
        { name: 'variant', type: 'EmptyMediaVariant', default: '"default"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'EmptyTitle',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'EmptyDescription',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'EmptyContent',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
