---
title: Toggle Group
description: A set of two-state buttons that can be toggled on or off.
registryDependencies:
  - toggle
api:
  - name: ToggleGroup
    props:
      - name: type
        type: '"multiple" | "single"'
      - name: value
        type: 'string | string[]'
        description: Controlled pressed item value; `''` when none is pressed.
      - name: defaultValue
        type: 'string | string[]'
      - name: onValueChange
        type: '((value: string) => void) | ((value: string[]) => void)'
      - name: variant
        type: ToggleVariant
      - name: size
        type: ToggleSize
      - name: spacing
        type: number
        default: '0'
        description: Gap between items in spacing units (`0.25rem` each). `0` joins the items.
      - name: disabled
        type: boolean
      - name: rovingFocus
        type: boolean
        description: Arrow keys move focus between items and only one item is in the tab sequence.
      - name: loop
        type: boolean
        default: 'true'
        description: Arrow-key navigation wraps from the last item to the first and back.
      - name: orientation
        type: '"horizontal" | "vertical"'
        description: Restricts arrow keys to one axis; both axes navigate when unset.
      - name: dir
        type: '"rtl" | "ltr"'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: ToggleGroupItem
    props:
      - name: value
        type: string
      - name: variant
        type: ToggleVariant
      - name: size
        type: ToggleSize
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="toggle-group-demo"}

## Installation

::component-install

## Usage

```tsx
import { ToggleGroup, ToggleGroupItem } from '#app/ui/toggle-group.tsx'
```

```tsx
<ToggleGroup type="single">
  <ToggleGroupItem value="a">A</ToggleGroupItem>
  <ToggleGroupItem value="b">B</ToggleGroupItem>
  <ToggleGroupItem value="c">C</ToggleGroupItem>
</ToggleGroup>
```

## Examples

### Outline

Use `variant="outline"` for an outline style.

::example{name="toggle-group-outline"}

### Spacing

Use `spacing` to add spacing between toggle group items.

::example{name="toggle-group-spacing"}

### Disabled

::example{name="toggle-group-disabled"}

### Lg

::example{name="toggle-group-lg"}

### Single

::example{name="toggle-group-single"}

### Sm

::example{name="toggle-group-sm"}

## API Reference

::api-reference
