---
title: Progress
description: 'Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.'
api:
  - name: Progress
    description: A `role="progressbar"` track with an indicator.
    props:
      - name: value
        type: number | null
        description: Omit or pass `null` for an indeterminate state.
      - name: max
        type: number
        default: '100'
      - name: getValueLabel
        type: '(value: number, max: number) => string'
        description: Accessible value text. Defaults to the rounded percentage.
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="progress-demo"}

## Installation

::component-install

## Usage

```tsx
import { Progress } from '#app/ui/progress.tsx'
```

```tsx
<Progress value={33} />
```

## API Reference

::api-reference
