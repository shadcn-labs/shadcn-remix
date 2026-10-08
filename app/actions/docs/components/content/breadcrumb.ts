import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'breadcrumb',
  title: 'Breadcrumb',
  description: 'Displays the path to the current resource using a hierarchy of links.',
  registryDependencies: ['icons'],
  usage: {
    imports: `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '#app/ui/breadcrumb.tsx'`,
    code: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/components">Components</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
  },
  examples: [
    { name: 'breadcrumb-demo' },
    { name: 'breadcrumb-separator', title: 'Custom separator', description: 'Use a custom component as `children` for `<BreadcrumbSeparator />` to create a custom separator.' },
    { name: 'breadcrumb-dropdown', title: 'Dropdown', description: 'You can compose `<BreadcrumbItem />` with a `<DropdownMenu />` to create a dropdown in the breadcrumb.' },
    { name: 'breadcrumb-ellipsis', title: 'Collapsed', description: 'We provide a `<BreadcrumbEllipsis />` component to show a collapsed state when the breadcrumb is too long.' },
    { name: 'breadcrumb-link', title: 'Link component', description: '`BreadcrumbLink` is a plain `<a>`. Pass `href` and any anchor attributes, or apply its styles to your own element with `mix`.' },
  ],
  api: [
    {
      name: 'Breadcrumb',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'BreadcrumbList',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'BreadcrumbItem',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'BreadcrumbLink',
      description: 'A breadcrumb `<a>`. Remix has no `asChild`: links are plain anchors, so pass `href` (and any other anchor attribute or mixin, e.g. `link(...)`) directly.',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'BreadcrumbPage',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'BreadcrumbSeparator',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'BreadcrumbEllipsis',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
