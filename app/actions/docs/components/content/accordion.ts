import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'accordion',
  title: 'Accordion',
  description: 'A vertically stacked set of interactive headings that each reveal a section of content.',
  dependencies: ['@remix-run/ui'],
  registryDependencies: ['icons'],
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/primitives/docs/components/accordion' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/primitives/docs/components/accordion#api-reference' },
  ],
  usage: {
    imports: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '#app/ui/accordion.tsx'`,
    code: `<Accordion type="single" collapsible defaultValue="item-1">
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>
      Yes. It adheres to the WAI-ARIA design pattern.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
  },
  notes: [
    {
      title: 'Composition',
      body: 'Use the following composition to build an `Accordion`:',
      code: `Accordion
└── AccordionItem
    ├── AccordionTrigger
    └── AccordionContent`,
    },
  ],
  examples: [{ name: 'accordion-demo' }],
  api: [
    {
      name: 'Accordion',
      description: 'Root `<div>`. Arrow Up/Down, Home and End move focus between triggers.',
      props: [
        { name: 'type', type: '"single" | "multiple"', description: 'Whether one or several items can be open at once. Required.' },
        { name: 'value', type: 'string | string[]', description: 'Controlled open item(s). `""` means none in single mode.' },
        { name: 'defaultValue', type: 'string | string[]', description: 'Open item(s) on first render when uncontrolled.' },
        { name: 'onValueChange', type: '(value: string | string[]) => void' },
        { name: 'collapsible', type: 'boolean', default: 'false', description: 'Single mode: allow closing the open item.' },
        { name: 'disabled', type: 'boolean', default: 'false' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'AccordionItem',
      description: 'Item wrapper `<div>` with `data-state="open" | "closed"`.',
      props: [
        { name: 'value', type: 'string', description: 'Unique item value. Required.' },
        { name: 'disabled', type: 'boolean', default: 'false' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'AccordionTrigger',
      description: 'A `<button>` inside an `<h3>`, with a chevron that rotates when open.',
      props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }],
    },
    {
      name: 'AccordionContent',
      description: 'The collapsible region. Animates its height when toggled. `mix` styles the inner wrapper.',
      props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }],
    },
  ],
} satisfies ComponentDoc
