import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'combobox',
  title: 'Combobox',
  description: 'Autocomplete input with a list of suggestions.',
  registryDependencies: ['button', 'icons', 'input-group', 'popover'],
  links: [
    { label: 'Docs', href: 'https://base-ui.com/react/components/combobox' },
    { label: 'API Reference', href: 'https://base-ui.com/react/components/combobox#api-reference' },
  ],
  usage: {
    imports: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '#app/ui/combobox.tsx'`,
    code: `const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"]

export function ExampleCombobox() {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput placeholder="Select a framework" />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}`,
  },
  examples: [
    { name: 'combobox-demo' },
    { name: 'combobox-multiple', title: 'Multiple', description: 'A combobox with multiple selection using `multiple` and `ComboboxChips`.' },
    { name: 'combobox-clear', title: 'Clear Button', description: 'Use the `showClear` prop to show a clear button.' },
    { name: 'combobox-groups', title: 'Groups', description: 'Use `ComboboxGroup` and `ComboboxSeparator` to group items.' },
    { name: 'combobox-custom', title: 'Custom Items', description: 'You can render a custom component inside `ComboboxItem`.' },
    { name: 'combobox-invalid', title: 'Invalid', description: 'Use the `aria-invalid` prop to make the combobox invalid.' },
    { name: 'combobox-disabled', title: 'Disabled', description: 'Use the `disabled` prop to disable the combobox.' },
    { name: 'combobox-auto-highlight', title: 'Auto Highlight', description: 'Use the `autoHighlight` prop to automatically highlight the first item on filter.' },
    { name: 'combobox-popup', title: 'Popup', description: 'You can trigger the combobox from a button or any other component by using the `render` prop. Move the `ComboboxInput` inside the `ComboboxContent`.' },
    { name: 'combobox-input-group', title: 'Input Group', description: 'You can add an addon to the combobox by using the `InputGroupAddon` component inside the `ComboboxInput`.' },
  ],
  api: [
    {
      name: 'Combobox',
      props: [
        { name: 'items', type: 'readonly unknown[]' },
        { name: 'multiple', type: 'boolean' },
        { name: 'value', type: 'unknown' },
        { name: 'defaultValue', type: 'unknown' },
        { name: 'onValueChange', type: 'ItemCallback<void, []>' },
        { name: 'open', type: 'boolean' },
        { name: 'defaultOpen', type: 'boolean' },
        { name: 'onOpenChange', type: '((open: boolean) => void)' },
        { name: 'inputValue', type: 'string' },
        { name: 'defaultInputValue', type: 'string' },
        { name: 'onInputValueChange', type: '((value: string) => void)' },
        { name: 'autoHighlight', type: 'boolean', description: 'Highlights the first matching item while typing.' },
        { name: 'disabled', type: 'boolean' },
        { name: 'itemToStringLabel', type: 'ItemCallback<string, []>', description: 'Text shown in the input / `ComboboxValue` for an item.' },
        { name: 'itemToStringValue', type: 'ItemCallback<string, []>', description: 'String submitted with forms; also the label when `itemToStringLabel` is not set.' },
        { name: 'filter', type: 'ItemCallback<boolean, [query: string]>', description: 'Custom filter. Defaults to a case-insensitive "contains" match on the item label.' },
        { name: 'name', type: 'string' },
      ],
    },
    {
      name: 'ComboboxInput',
      props: [
        { name: 'type', type: '"text"' },
        { name: 'mix', type: 'MixValue', description: 'Applied to the wrapping `InputGroup`, like shadcn\'s `className`.' },
        { name: 'showTrigger', type: 'boolean', default: 'true' },
        { name: 'showClear', type: 'boolean', default: 'false' },
      ],
    },
    {
      name: 'ComboboxTrigger',
      description: 'Toggles the popup. Without `ComboboxInput` it is the anchor too, e.g. a button-styled trigger: `<ComboboxTrigger mix={buttonVariants({ variant: \'outline\' })}><ComboboxValue /></ComboboxTrigger>`.',
      props: [
        { name: 'asInputGroupButton', type: 'boolean', description: 'Styles the trigger as the ghost `icon-xs` input-group button (used inside `ComboboxInput`).' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ComboboxClear',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ComboboxValue',
      props: [
        { name: 'placeholder', type: 'RemixNode' },
      ],
    },
    {
      name: 'ComboboxContent',
      props: [
        { name: 'side', type: 'Side', default: '"bottom"' },
        { name: 'align', type: 'Align', default: '"start"' },
        { name: 'sideOffset', type: 'number', default: '6' },
        { name: 'alignOffset', type: 'number', default: '0' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ComboboxList',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ComboboxItem',
      props: [
        { name: 'value', type: 'unknown' },
        { name: 'disabled', type: 'boolean' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ComboboxGroup',
      props: [
        { name: 'items', type: 'readonly unknown[]', default: '[]', description: 'The group\'s (already filtered) items, rendered by `ComboboxCollection`.' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ComboboxCollection',
      props: [
      ],
    },
    {
      name: 'ComboboxLabel',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ComboboxEmpty',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ComboboxSeparator',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ComboboxChips',
      description: 'The chips container; it is also the popup\'s anchor (shadcn\'s `useComboboxAnchor()`).',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ComboboxChip',
      props: [
        { name: 'value', type: 'unknown', description: 'The selected item this chip represents. Defaults to the item whose label is the chip text.' },
        { name: 'showRemove', type: 'boolean', default: 'true' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'ComboboxChipsInput',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
