---
title: Kbd
description: Used to display textual user input from keyboard.
api:
  - name: Kbd
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: KbdGroup
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="kbd-demo"}

## Installation

::component-install

## Usage

```tsx
import { Kbd } from '#app/ui/kbd.tsx'
```

```tsx
<Kbd>Ctrl</Kbd>
```

## Examples

### Group

Use the `KbdGroup` component to group keyboard keys together.

::example{name="kbd-group"}

### Button

Use the `Kbd` component inside a `Button` component to display a keyboard key inside a button.

::example{name="kbd-button"}

### Input Group

You can use the `Kbd` component inside a `InputGroupAddon` component to display a keyboard key inside an input group.

::example{name="kbd-input-group"}

## API Reference

::api-reference
