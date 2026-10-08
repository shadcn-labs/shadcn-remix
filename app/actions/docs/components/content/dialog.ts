import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'dialog',
  title: 'Dialog',
  description: 'A window overlaid on either the primary window or another dialog window, rendering the content underneath inert.',
  registryDependencies: ['button', 'icons'],
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/dialog' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/dialog#api-reference' },
  ],
  usage: {
    imports: `import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#app/ui/dialog.tsx'`,
    code: `<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Are you absolutely sure?</DialogTitle>
      <DialogDescription>
        This action cannot be undone. This will permanently delete your account
        and remove your data from our servers.
      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>`,
  },
  examples: [
    { name: 'dialog-demo' },
    { name: 'dialog-close-button', title: 'Custom Close Button', description: 'Replace the default close control with your own button.' },
  ],
  api: [
    {
      name: 'Dialog',
      props: [
        { name: 'open', type: 'boolean', description: 'Controlled open state.' },
        { name: 'defaultOpen', type: 'boolean', description: 'Initial open state when uncontrolled.' },
        { name: 'onOpenChange', type: '((open: boolean) => void)', description: 'Called whenever the dialog requests to open or close.' },
      ],
    },
    {
      name: 'DialogTrigger',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DialogPortal',
      description: 'Radix portals the overlay and content to `document.body`. Here they render inside a native modal `<dialog>` in the top layer instead: it escapes overflow/stacking contexts, traps focus, makes the rest of the page inert, and closes on Escape. The `<dialog>` stays open until the exit animations of its overlay and content have finished.',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DialogClose',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DialogOverlay',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DialogContent',
      props: [
        { name: 'showCloseButton', type: 'boolean', default: 'true', description: 'Render the close (X) button in the top-right corner.' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DialogHeader',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DialogFooter',
      props: [
        { name: 'showCloseButton', type: 'boolean', default: 'false', description: 'Append an outline "Close" button.' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DialogTitle',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'DialogDescription',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
