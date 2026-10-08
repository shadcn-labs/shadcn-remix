import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'tooltip',
  title: 'Tooltip',
  description: 'A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.',
  registryDependencies: ['popover'],
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/tooltip' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/tooltip#api-reference' },
  ],
  usage: {
    imports: `import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '#app/ui/tooltip.tsx'`,
    code: `<Tooltip>
  <TooltipTrigger>Hover</TooltipTrigger>
  <TooltipContent>
    <p>Add to library</p>
  </TooltipContent>
</Tooltip>`,
  },
  examples: [
    { name: 'tooltip-demo' },
  ],
  api: [
    {
      name: 'TooltipProvider',
      props: [
        { name: 'delayDuration', type: 'number' },
        { name: 'skipDelayDuration', type: 'number' },
      ],
    },
    {
      name: 'Tooltip',
      props: [
        { name: 'open', type: 'boolean' },
        { name: 'defaultOpen', type: 'boolean' },
        { name: 'onOpenChange', type: '((open: boolean) => void)' },
        { name: 'delayDuration', type: 'number', description: 'Overrides the provider\'s `delayDuration` for this tooltip.' },
      ],
    },
    {
      name: 'TooltipTrigger',
      description: 'Renders the element the tooltip describes. shadcn\'s `asChild` maps to `mix`: `<TooltipTrigger mix={buttonVariants({ variant: \'outline\' })}>Hover</TooltipTrigger>`.',
      props: [
        { name: 'mix', type: 'MixValue' },
        { name: 'href', type: 'string', description: 'Renders an `<a>` instead of a `<button>` (shadcn\'s `asChild` with a link).' },
        { name: 'target', type: 'string' },
        { name: 'rel', type: 'string' },
      ],
    },
    {
      name: 'TooltipContent',
      props: [
        { name: 'side', type: 'Side', default: '"top"' },
        { name: 'align', type: 'Align', default: '"center"' },
        { name: 'sideOffset', type: 'number', default: '0' },
        { name: 'alignOffset', type: 'number', default: '0' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
