import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'sheet',
  title: 'Sheet',
  description: 'Extends the Dialog component to display content that complements the main content of the screen.',
  registryDependencies: ['dialog', 'icons'],
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/dialog' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/dialog#api-reference' },
  ],
  usage: {
    imports: `import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '#app/ui/sheet.tsx'`,
    code: `<Sheet>
  <SheetTrigger>Open</SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Are you absolutely sure?</SheetTitle>
      <SheetDescription>This action cannot be undone.</SheetDescription>
    </SheetHeader>
  </SheetContent>
</Sheet>`,
  },
  examples: [
    { name: 'sheet-demo' },
    { name: 'sheet-side', title: 'Side', description: 'Use the `side` prop on `SheetContent` to set the edge of the screen where the sheet appears. Values are `top`, `right`, `bottom`, or `left`.' },
  ],
  api: [
    {
      name: 'Sheet',
      props: [
        { name: 'open', type: 'boolean', description: 'Controlled open state.' },
        { name: 'defaultOpen', type: 'boolean', description: 'Initial open state when uncontrolled.' },
        { name: 'onOpenChange', type: '((open: boolean) => void)', description: 'Called whenever the dialog requests to open or close.' },
      ],
    },
    {
      name: 'SheetTrigger',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SheetClose',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SheetContent',
      props: [
        { name: 'side', type: 'SheetSide', default: '"right"', description: 'The edge of the screen the sheet slides in from.' },
        { name: 'showCloseButton', type: 'boolean', default: 'true', description: 'Render the close (X) button in the top-right corner.' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SheetHeader',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SheetFooter',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SheetTitle',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SheetDescription',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
