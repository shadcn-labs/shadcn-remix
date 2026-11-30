---
title: Checkbox
description: A control that allows the user to toggle between checked and not checked.
registryDependencies:
  - icons
api:
  - name: Checkbox
    description: 'A control that allows the user to toggle between checked and not checked. Renders a `<button role="checkbox">`; when it belongs to a form, a hidden native checkbox mirrors its state so `name`/`value`/`required` work with native form submission and validation.'
    props:
      - name: checked
        type: CheckedState
        description: Controlled checked state.
      - name: defaultChecked
        type: CheckedState
        description: Initial checked state when uncontrolled.
      - name: onCheckedChange
        type: '((checked: CheckedState) => void)'
      - name: required
        type: boolean
      - name: value
        type: string
        default: '"on"'
        description: Value submitted with the form when checked.
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="checkbox-demo"}

## Installation

::component-install

## Usage

```tsx
import { Checkbox } from '#app/ui/checkbox.tsx'
```

```tsx
<Checkbox />
```

## Examples

### Disabled

Use the `disabled` prop to prevent interaction and add the `data-disabled` attribute to the `<Field>` component for disabled styles.

::example{name="checkbox-disabled"}

### With text

::example{name="checkbox-with-text"}

## API Reference

::api-reference
