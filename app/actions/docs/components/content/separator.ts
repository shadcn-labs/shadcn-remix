import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'separator',
  title: 'Separator',
  description: 'Visually or semantically separates content.',
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/separator' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/separator#api-reference' },
  ],
  usage: {
    imports: `import { Separator } from '#app/ui/separator.tsx'`,
    code: `<Separator />`,
  },
  examples: [
    { name: 'separator-demo' },
  ],
  api: [
    {
      name: 'Separator',
      props: [
        { name: 'orientation', type: '"horizontal" | "vertical"', default: '"horizontal"' },
        { name: 'decorative', type: 'boolean', default: 'true', description: 'When `true` (default) the separator is purely visual (`role="none"`); when `false` it is exposed to assistive technology as `role="separator"`.' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
