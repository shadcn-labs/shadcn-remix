import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'badge',
  title: 'Badge',
  description: 'Displays a badge or a component that looks like a badge.',
  usage: {
    imports: `import { Badge } from '#app/ui/badge.tsx'`,
    code: `<Badge variant="default | outline | secondary | destructive">Badge</Badge>`,
  },
  examples: [
    { name: 'badge-demo' },
    { name: 'badge-destructive', title: 'Destructive' },
    { name: 'badge-outline', title: 'Outline' },
    { name: 'badge-secondary', title: 'Secondary' },
  ],
  api: [
    {
      name: 'Badge',
      props: [
        { name: 'variant', type: 'BadgeVariant', default: '"default"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
