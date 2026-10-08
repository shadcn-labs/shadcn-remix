import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'button',
  title: 'Button',
  description: 'Displays a button or a component that looks like a button.',
  usage: {
    imports: "import { Button } from '#app/ui/button.tsx'",
    code: '<Button variant="outline">Button</Button>',
  },
  examples: [
    { name: 'button-demo' },
    { name: 'button-size', title: 'Size', description: 'Use the `size` prop to change the size of the button.' },
    { name: 'button-default', title: 'Default' },
    { name: 'button-outline', title: 'Outline' },
    { name: 'button-secondary', title: 'Secondary' },
    { name: 'button-ghost', title: 'Ghost' },
    { name: 'button-destructive', title: 'Destructive' },
    { name: 'button-link', title: 'Link' },
    { name: 'button-icon', title: 'Icon' },
    { name: 'button-with-icon', title: 'With Icon' },
    {
      name: 'button-rounded',
      title: 'Rounded',
      description: 'Pass a `css(...)` mix to override styles, the equivalent of `className="rounded-full"`.',
    },
    {
      name: 'button-loading',
      title: 'Spinner',
      description: 'Render a `<Spinner />` inside the button to show a loading state.',
    },
    {
      name: 'button-as-child',
      title: 'As Child',
      description:
        'Remix components have no `asChild`. Apply `buttonVariants()` to any element to make it look like a button, here a link.',
    },
  ],
  api: [
    {
      name: 'Button',
      description: 'Renders a native `<button>`. Accepts every `<button>` attribute plus `mix`.',
      props: [
        {
          name: 'variant',
          type: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link"',
          default: '"default"',
        },
        {
          name: 'size',
          type: '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"',
          default: '"default"',
        },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'buttonVariants',
      description: 'Returns the button styles as a mix for any element.',
      props: [
        { name: 'variant', type: 'ButtonVariant', default: '"default"' },
        { name: 'size', type: 'ButtonSize', default: '"default"' },
      ],
    },
  ],
} satisfies ComponentDoc
