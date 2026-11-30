---
title: Toggle
description: A two-state button that can be either on or off.
api:
  - name: Toggle
    props:
      - name: pressed
        type: boolean
        description: Controlled pressed state.
      - name: defaultPressed
        type: boolean
        description: Initial pressed state when uncontrolled.
      - name: onPressedChange
        type: '((pressed: boolean) => void)'
      - name: variant
        type: ToggleVariant
        default: '"default"'
      - name: size
        type: ToggleSize
        default: '"default"'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="toggle-demo"}

## Installation

::component-install

## Usage

```tsx
import { Toggle } from '#app/ui/toggle.tsx'
```

```tsx
<Toggle>Toggle</Toggle>
```

## Examples

### Outline

Use `variant="outline"` for an outline style.

::example{name="toggle-outline"}

### Disabled

::example{name="toggle-disabled"}

### Lg

::example{name="toggle-lg"}

### Sm

::example{name="toggle-sm"}

### With text

::example{name="toggle-with-text"}

## API Reference

::api-reference
