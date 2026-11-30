---
title: Button
description: Displays a button or a component that looks like a button.
api:
  - name: Button
    description: Renders a native `<button>`. Accepts every `<button>` attribute plus `mix`.
    props:
      - name: variant
        type: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link"'
        default: '"default"'
      - name: size
        type: '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"'
        default: '"default"'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: buttonVariants
    description: Returns the button styles as a mix for any element.
    props:
      - name: variant
        type: ButtonVariant
        default: '"default"'
      - name: size
        type: ButtonSize
        default: '"default"'
---

::example{name="button-demo"}

## Installation

::component-install

## Usage

```tsx
import { Button } from '#app/ui/button.tsx'
```

```tsx
<Button variant="outline">Button</Button>
```

## Examples

### Size

Use the `size` prop to change the size of the button.

::example{name="button-size"}

### Default

::example{name="button-default"}

### Outline

::example{name="button-outline"}

### Secondary

::example{name="button-secondary"}

### Ghost

::example{name="button-ghost"}

### Destructive

::example{name="button-destructive"}

### Link

::example{name="button-link"}

### Icon

::example{name="button-icon"}

### With Icon

::example{name="button-with-icon"}

### Rounded

Pass a `css(...)` mix to override styles, the equivalent of `className="rounded-full"`.

::example{name="button-rounded"}

### Spinner

Render a `<Spinner />` inside the button to show a loading state.

::example{name="button-loading"}

### As Child

Remix components have no `asChild`. Apply `buttonVariants()` to any element to make it look like a button, here a link.

::example{name="button-as-child"}

## API Reference

::api-reference
