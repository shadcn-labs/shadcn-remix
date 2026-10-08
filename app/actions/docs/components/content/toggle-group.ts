import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'toggle-group',
  title: 'Toggle Group',
  description: 'A set of two-state buttons that can be toggled on or off.',
  registryDependencies: ['toggle'],
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/toggle-group' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/toggle-group#api-reference' },
  ],
  usage: {
    imports: `import { ToggleGroup, ToggleGroupItem } from '#app/ui/toggle-group.tsx'`,
    code: `<ToggleGroup type="single">
  <ToggleGroupItem value="a">A</ToggleGroupItem>
  <ToggleGroupItem value="b">B</ToggleGroupItem>
  <ToggleGroupItem value="c">C</ToggleGroupItem>
</ToggleGroup>`,
  },
  examples: [
    { name: 'toggle-group-demo' },
    { name: 'toggle-group-outline', title: 'Outline', description: 'Use `variant="outline"` for an outline style.' },
    { name: 'toggle-group-spacing', title: 'Spacing', description: 'Use `spacing` to add spacing between toggle group items.' },
    { name: 'toggle-group-disabled', title: 'Disabled' },
    { name: 'toggle-group-lg', title: 'Lg' },
    { name: 'toggle-group-single', title: 'Single' },
    { name: 'toggle-group-sm', title: 'Sm' },
  ],
  api: [
    {
      name: 'ToggleGroup',
      props: [
        { name: 'type', type: '"multiple" | "single"' },
        { name: 'value', type: 'string | string[]', description: 'Controlled pressed item value; `\'\'` when none is pressed.' },
        { name: 'defaultValue', type: 'string | string[]' },
        { name: 'onValueChange', type: '((value: string) => void) | ((value: string[]) => void)' },
        { name: 'variant', type: 'ToggleVariant' },
        { name: 'size', type: 'ToggleSize' },
        { name: 'spacing', type: 'number', default: '0', description: 'Gap between items in spacing units (`0.25rem` each). `0` joins the items.' },
        { name: 'disabled', type: 'boolean' },
        { name: 'rovingFocus', type: 'boolean', description: 'Arrow keys move focus between items and only one item is in the tab sequence.' },
        { name: 'loop', type: 'boolean', default: 'true', description: 'Arrow-key navigation wraps from the last item to the first and back.' },
        { name: 'orientation', type: '"horizontal" | "vertical"', description: 'Restricts arrow keys to one axis; both axes navigate when unset.' },
        { name: 'dir', type: '"rtl" | "ltr"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ToggleGroupItem',
      props: [
        { name: 'value', type: 'string' },
        { name: 'variant', type: 'ToggleVariant' },
        { name: 'size', type: 'ToggleSize' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
