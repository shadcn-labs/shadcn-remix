---
title: Field
description: 'Combine labels, controls, and help text to compose accessible form fields and grouped inputs.'
registryDependencies:
  - label
  - separator
api:
  - name: FieldSet
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: FieldLegend
    props:
      - name: variant
        type: '"legend" | "label"'
        default: '"legend"'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: FieldGroup
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: Field
    props:
      - name: orientation
        type: FieldOrientation
        default: '"vertical"'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: FieldContent
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: FieldLabel
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: FieldTitle
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: FieldDescription
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: FieldSeparator
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: FieldError
    props:
      - name: errors
        type: '({ message?: string | undefined; } | undefined)[]'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="field-demo"}

## Installation

::component-install

## Usage

```tsx
import {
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
} from '#app/ui/field.tsx'
```

```tsx
<FieldSet>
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
</FieldSet>
```

## Examples

### Input

::example{name="field-input"}

### Textarea

::example{name="field-textarea"}

### Select

::example{name="field-select"}

### Fieldset

::example{name="field-fieldset"}

### Checkbox

::example{name="field-checkbox"}

### Radio

::example{name="field-radio"}

### Switch

::example{name="field-switch"}

### Choice Card

Wrap `Field` components inside `FieldLabel` to create selectable field groups. This works with `RadioItem`, `Checkbox` and `Switch` components.

::example{name="field-choice-card"}

### Field Group

Stack `Field` components with `FieldGroup`. Add `FieldSeparator` to divide them.

::example{name="field-group"}

### Responsive Layout

- **Vertical fields:** Default orientation stacks label, control, and helper text—ideal for mobile-first layouts.
- **Horizontal fields:** Set `orientation="horizontal"` on `Field` to align the label and control side-by-side. Pair with `FieldContent` to keep descriptions aligned.
- **Responsive fields:** Set `orientation="responsive"` for automatic column layouts inside container-aware parents. Apply `@container/field-group` classes on `FieldGroup` to switch orientations at specific breakpoints.

::example{name="field-responsive"}

## API Reference

::api-reference
