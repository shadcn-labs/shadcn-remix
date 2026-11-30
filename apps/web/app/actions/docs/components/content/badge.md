---
title: Badge
description: Displays a badge or a component that looks like a badge.
api:
  - name: Badge
    props:
      - name: variant
        type: BadgeVariant
        default: '"default"'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="badge-demo"}

## Installation

::component-install

## Usage

```tsx
import { Badge } from '#app/ui/badge.tsx'
```

```tsx
<Badge variant="default | outline | secondary | destructive">Badge</Badge>
```

## Examples

### Destructive

::example{name="badge-destructive"}

### Outline

::example{name="badge-outline"}

### Secondary

::example{name="badge-secondary"}

## API Reference

::api-reference
