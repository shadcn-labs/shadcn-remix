---
title: Separator
description: Visually or semantically separates content.
api:
  - name: Separator
    props:
      - name: orientation
        type: '"horizontal" | "vertical"'
        default: '"horizontal"'
      - name: decorative
        type: boolean
        default: 'true'
        description: When `true` (default) the separator is purely visual (`role="none"`); when `false` it is exposed to assistive technology as `role="separator"`.
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="separator-demo"}

## Installation

::component-install

## Usage

```tsx
import { Separator } from '#app/ui/separator.tsx'
```

```tsx
<Separator />
```

## API Reference

::api-reference
