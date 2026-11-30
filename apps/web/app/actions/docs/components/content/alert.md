---
title: Alert
description: Displays a callout for user attention.
api:
  - name: Alert
    description: Displays a callout for user attention. Renders a `<div role="alert">`.
    props:
      - name: variant
        type: '"default" | "destructive"'
        default: '"default"'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: AlertTitle
    description: The title of the alert.
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: AlertDescription
    description: The description or content of the alert.
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="alert-demo"}

## Installation

::component-install

## Usage

```tsx
import { Alert, AlertDescription, AlertTitle } from '#app/ui/alert.tsx'
import { InfoIcon } from '#app/ui/icons.tsx'
```

```tsx
<Alert>
  <InfoIcon />
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>
    You can add components and dependencies to your app using the cli.
  </AlertDescription>
</Alert>
```

## Composition

Use the following composition to build an `Alert`. Place an icon as the first child to get the icon column:

```tsx
Alert
├── Icon
├── AlertTitle
└── AlertDescription
```

## Examples

### Destructive

Use `variant="destructive"` to create a destructive alert.

::example{name="alert-destructive"}

## API Reference

::api-reference
