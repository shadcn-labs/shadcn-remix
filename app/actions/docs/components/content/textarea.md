---
title: Textarea
description: Displays a form textarea or a component that looks like a textarea.
api:
  - name: Textarea
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="textarea-demo"}

## Installation

::component-install

## Usage

```tsx
import { Textarea } from '#app/ui/textarea.tsx'
```

```tsx
<Textarea />
```

## Examples

### Disabled

Use the `disabled` prop to disable the textarea. To style the disabled state, add the `data-disabled` attribute to the `Field` component.

::example{name="textarea-disabled"}

### With button

::example{name="textarea-with-button"}

### With label

::example{name="textarea-with-label"}

### With text

::example{name="textarea-with-text"}

## API Reference

::api-reference
