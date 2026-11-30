---
title: Spinner
description: An indicator that can be used to show a loading state.
registryDependencies:
  - icons
api:
  - name: Spinner
    description: 'shadcn''s `size-4 animate-spin`. The default 16px size is the SVG''s `width`/`height` attributes, so parent rules such as Badge''s `[&>svg]:size-3` and any `mix` size win over it, exactly like Tailwind specificity does for `size-4`. The `size-4` class keeps the spinner out of `[class*="size-"]` icon-sizing rules (Button, Empty, Item…), as in shadcn.'
    props:
      - name: size
        type: string | number
      - name: strokeWidth
        type: string | number
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="spinner-demo"}

## Installation

::component-install

## Usage

```tsx
import { Spinner } from '#app/ui/spinner.tsx'
```

```tsx
<Spinner />
```

## Examples

### Customization

You can replace the default spinner icon with any other icon by editing the `Spinner` component.

::example{name="spinner-custom"}

### Size

Use the `size-*` utility class to change the size of the spinner.

::example{name="spinner-size"}

### Button

Add a spinner to a button to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.

::example{name="spinner-button"}

### Badge

Add a spinner to a badge to indicate a loading state. Place the `<Spinner />` before the label with `data-icon="inline-start"` for a start position, or after the label with `data-icon="inline-end"` for an end position.

::example{name="spinner-badge"}

### Input Group

::example{name="spinner-input-group"}

### Empty

::example{name="spinner-empty"}

### Basic

::example{name="spinner-basic"}

### Color

::example{name="spinner-color"}

### Item

::example{name="spinner-item"}

## API Reference

::api-reference
