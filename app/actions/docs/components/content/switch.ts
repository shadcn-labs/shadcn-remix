import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'switch',
  title: 'Switch',
  description: 'A control that allows the user to toggle between checked and not checked.',
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/switch' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/switch#api-reference' },
  ],
  usage: {
    imports: `import { Switch } from '#app/ui/switch.tsx'`,
    code: `<Switch />`,
  },
  examples: [
    { name: 'switch-demo' },
  ],
  api: [
    {
      name: 'Switch',
      description: 'A control that allows the user to toggle between checked and not checked. Renders a `<button role="switch">`; when it belongs to a form, a hidden native checkbox mirrors its state so `name`/`value`/`required` work with native form submission and validation.',
      props: [
        { name: 'checked', type: 'boolean', description: 'Controlled checked state.' },
        { name: 'defaultChecked', type: 'boolean', description: 'Initial checked state when uncontrolled.' },
        { name: 'onCheckedChange', type: '((checked: boolean) => void)' },
        { name: 'required', type: 'boolean' },
        { name: 'value', type: 'string', default: '"on"', description: 'Value submitted with the form when checked.' },
        { name: 'size', type: '"default" | "sm"', default: '"default"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
