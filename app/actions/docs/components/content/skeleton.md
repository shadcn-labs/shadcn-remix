---
title: Skeleton
description: Use to show a placeholder while content is loading.
api:
  - name: Skeleton
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="skeleton-demo"}

## Installation

::component-install

## Usage

```tsx
import { css } from 'remix/component'

import { Skeleton } from '#app/ui/skeleton.tsx'
```

```tsx
<Skeleton mix={css({ height: '20px', width: '100px', borderRadius: '9999px' })} />
```

## Examples

### Card

::example{name="skeleton-card"}

## API Reference

::api-reference
