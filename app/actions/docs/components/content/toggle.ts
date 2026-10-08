import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'toggle',
  title: 'Toggle',
  description: 'A two-state button that can be either on or off.',
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/toggle' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/toggle#api-reference' },
  ],
  usage: {
    imports: `import { Toggle } from '#app/ui/toggle.tsx'`,
    code: `<Toggle>Toggle</Toggle>`,
  },
  examples: [
    { name: 'toggle-demo' },
    { name: 'toggle-outline', title: 'Outline', description: 'Use `variant="outline"` for an outline style.' },
    { name: 'toggle-disabled', title: 'Disabled' },
    { name: 'toggle-lg', title: 'Lg' },
    { name: 'toggle-sm', title: 'Sm' },
    { name: 'toggle-with-text', title: 'With text' },
  ],
  api: [
    {
      name: 'Toggle',
      props: [
        { name: 'pressed', type: 'boolean', description: 'Controlled pressed state.' },
        { name: 'defaultPressed', type: 'boolean', description: 'Initial pressed state when uncontrolled.' },
        { name: 'onPressedChange', type: '((pressed: boolean) => void)' },
        { name: 'variant', type: 'ToggleVariant', default: '"default"' },
        { name: 'size', type: 'ToggleSize', default: '"default"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
