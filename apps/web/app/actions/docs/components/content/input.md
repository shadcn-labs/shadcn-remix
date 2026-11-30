---
title: Input
description: A text input component for forms and user data entry with built-in styling and accessibility features.
api:
  - name: Input
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="input-demo"}

## Installation

::component-install

## Usage

```tsx
import { Input } from '#app/ui/input.tsx'
```

```tsx
<Input />
```

## Examples

### Disabled

Use the `disabled` prop to disable the input. To style the disabled state, add the `data-disabled` attribute to the `Field` component.

::example{name="input-disabled"}

### File

Use the `type="file"` prop to create a file input.

::example{name="input-file"}

### With button

::example{name="input-with-button"}

### With label

::example{name="input-with-label"}

### With text

::example{name="input-with-text"}

## API Reference

::api-reference
