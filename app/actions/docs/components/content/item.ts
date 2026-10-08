import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'item',
  title: 'Item',
  description: 'A versatile component for displaying content with media, title, description, and actions.',
  registryDependencies: ['separator'],
  usage: {
    imports: `import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '#app/ui/item.tsx'`,
    code: `<Item>
  <ItemMedia variant="icon">
    <Icon />
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Title</ItemTitle>
    <ItemDescription>Description</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button>Action</Button>
  </ItemActions>
</Item>`,
  },
  examples: [
    { name: 'item-demo' },
    { name: 'item-variant', title: 'Variant', description: 'Use the `variant` prop to change the visual style of the item.' },
    { name: 'item-size', title: 'Size', description: 'Use the `size` prop to change the size of the item. Available sizes are `default`, `sm`, and `xs`.' },
    { name: 'item-icon', title: 'Icon', description: 'Use `ItemMedia` with `variant="icon"` to display an icon.' },
    { name: 'item-avatar', title: 'Avatar', description: 'You can use `ItemMedia` with `variant="avatar"` to display an avatar.' },
    { name: 'item-image', title: 'Image', description: 'Use `ItemMedia` with `variant="image"` to display an image.' },
    { name: 'item-group', title: 'Group', description: 'Use `ItemGroup` to group related items together.' },
    { name: 'item-header', title: 'Header', description: 'Use `ItemHeader` to add a header above the item content.' },
    { name: 'item-link', title: 'Link', description: 'Pass `href` to render the item as a link. The hover and focus states are applied to the anchor element.' },
    { name: 'item-dropdown', title: 'Dropdown' },
  ],
  api: [
    {
      name: 'ItemGroup',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ItemSeparator',
      props: [
        { name: 'orientation', type: '"horizontal" | "vertical"' },
        { name: 'decorative', type: 'boolean', description: 'When `true` (default) the separator is purely visual (`role="none"`); when `false` it is exposed to assistive technology as `role="separator"`.' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'Item',
      props: [
        { name: 'mix', type: 'MixValue' },
        { name: 'href', type: 'string' },
        { name: 'target', type: 'string' },
        { name: 'rel', type: 'string' },
        { name: 'variant', type: 'ItemVariant', default: '"default"' },
        { name: 'size', type: 'ItemSize', default: '"default"' },
      ],
    },
    {
      name: 'ItemMedia',
      props: [
        { name: 'variant', type: 'ItemMediaVariant', default: '"default"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ItemContent',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ItemTitle',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ItemDescription',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ItemActions',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ItemHeader',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ItemFooter',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
