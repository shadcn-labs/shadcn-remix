import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'field',
  title: 'Field',
  description: 'Combine labels, controls, and help text to compose accessible form fields and grouped inputs.',
  registryDependencies: ['label', 'separator'],
  usage: {
    imports: `import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from '#app/ui/field.tsx'`,
    code: `<FieldSet>
  <FieldLegend>Profile</FieldLegend>
  <FieldDescription>This appears on invoices and emails.</FieldDescription>
  <FieldGroup>
    <Field>
      <FieldLabel htmlFor="name">Full name</FieldLabel>
      <Input id="name" autoComplete="off" placeholder="Evil Rabbit" />
      <FieldDescription>This appears on invoices and emails.</FieldDescription>
    </Field>
    <Field>
      <FieldLabel htmlFor="username">Username</FieldLabel>
      <Input id="username" autoComplete="off" aria-invalid />
      <FieldError>Choose another username.</FieldError>
    </Field>
    <Field orientation="horizontal">
      <Switch id="newsletter" />
      <FieldLabel htmlFor="newsletter">Subscribe to the newsletter</FieldLabel>
    </Field>
  </FieldGroup>
</FieldSet>`,
  },
  examples: [
    { name: 'field-demo' },
    { name: 'field-input', title: 'Input' },
    { name: 'field-textarea', title: 'Textarea' },
    { name: 'field-select', title: 'Select' },
    { name: 'field-fieldset', title: 'Fieldset' },
    { name: 'field-checkbox', title: 'Checkbox', description: 'styleName="radix-nova"' },
    { name: 'field-radio', title: 'Radio' },
    { name: 'field-switch', title: 'Switch' },
    { name: 'field-choice-card', title: 'Choice Card', description: 'Wrap `Field` components inside `FieldLabel` to create selectable field groups. This works with `RadioItem`, `Checkbox` and `Switch` components.' },
    { name: 'field-group', title: 'Field Group', description: 'Stack `Field` components with `FieldGroup`. Add `FieldSeparator` to divide them.' },
    { name: 'field-responsive', title: 'Responsive Layout', description: '- **Vertical fields:** Default orientation stacks label, control, and helper text—ideal for mobile-first layouts. - **Horizontal fields:** Set `orientation="horizontal"` on `Field` to align the label and control side-by-side. Pair with `FieldContent` to keep descriptions aligned. - **Responsive fields:** Set `orientation="responsive"` for automatic column layouts inside container-aware parents. Apply `@container/field-group` classes on `FieldGroup` to switch orientations at specific breakpoints.' },
  ],
  api: [
    {
      name: 'FieldSet',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'FieldLegend',
      props: [
        { name: 'variant', type: '"legend" | "label"', default: '"legend"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'FieldGroup',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'Field',
      props: [
        { name: 'orientation', type: 'FieldOrientation', default: '"vertical"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'FieldContent',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'FieldLabel',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'FieldTitle',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'FieldDescription',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'FieldSeparator',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'FieldError',
      props: [
        { name: 'errors', type: '({ message?: string | undefined; } | undefined)[]' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
