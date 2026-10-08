import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'popover',
  title: 'Popover',
  description: 'Displays rich content in a portal, triggered by a button.',
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/popover' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/popover#api-reference' },
  ],
  usage: {
    imports: `import { buttonVariants } from '#app/ui/button.tsx'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '#app/ui/popover.tsx'`,
    code: `<Popover>
  <PopoverTrigger mix={buttonVariants({ variant: 'outline' })}>Open Popover</PopoverTrigger>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Title</PopoverTitle>
      <PopoverDescription>Description text here.</PopoverDescription>
    </PopoverHeader>
  </PopoverContent>
</Popover>`,
  },
  examples: [
    { name: 'popover-demo' },
  ],
  api: [
    {
      name: 'Popover',
      props: [
        { name: 'open', type: 'boolean' },
        { name: 'defaultOpen', type: 'boolean' },
        { name: 'onOpenChange', type: '((open: boolean) => void)' },
      ],
    },
    {
      name: 'PopoverTrigger',
      description: 'Renders a `<button>` that toggles the popover. shadcn\'s `asChild` maps to `mix`: `<PopoverTrigger mix={buttonVariants({ variant: \'outline\' })}>Open</PopoverTrigger>`.',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'PopoverAnchor',
      description: 'An optional element to position the content against instead of the trigger.',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'PopoverContent',
      props: [
        { name: 'side', type: 'Side', default: '"bottom"' },
        { name: 'align', type: 'Align', default: '"center"' },
        { name: 'sideOffset', type: 'number', default: '4' },
        { name: 'alignOffset', type: 'number', default: '0' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'PopoverHeader',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'PopoverTitle',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'PopoverDescription',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
