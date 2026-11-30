---
title: Label
description: Renders an accessible label associated with controls.
api:
  - name: Label
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="label-demo"}

## Installation

::component-install

## Usage

```tsx
import { Label } from '#app/ui/label.tsx'
```

```tsx
<Label htmlFor="email">Your email address</Label>
```

## Examples

### Label in Field

Use Field to group a form control with its FieldLabel, FieldDescription, and FieldError.

::example{name="field-demo"}

## API Reference

::api-reference
