---
title: Input Group
description: 'Add addons, buttons, and helper content to inputs.'
registryDependencies:
  - button
  - input
  - textarea
api:
  - name: InputGroup
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: InputGroupAddon
    props:
      - name: align
        type: InputGroupAddonAlign
        default: '"inline-start"'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: InputGroupButton
    props:
      - name: size
        type: InputGroupButtonSize
        default: '"xs"'
      - name: variant
        type: ButtonVariant
        default: '"ghost"'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: InputGroupText
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: InputGroupInput
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: InputGroupTextarea
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="input-group-demo"}

## Installation

::component-install

## Usage

```tsx
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from '#app/ui/input-group.tsx'
```

```tsx
<InputGroup>
  <InputGroupInput placeholder="Search..." />
  <InputGroupAddon>
    <SearchIcon />
  </InputGroupAddon>
</InputGroup>
```

## Examples

### Icon

::example{name="input-group-icon"}

### Text

::example{name="input-group-text"}

### Button

::example{name="input-group-button"}

### Dropdown

::example{name="input-group-dropdown"}

### Spinner

::example{name="input-group-spinner"}

### Textarea

::example{name="input-group-textarea"}

### Custom Input

Add the `data-slot="input-group-control"` attribute to your custom input for automatic focus state handling. Here's an example of a custom resizable textarea from a third-party library.

::example{name="input-group-custom"}

### Label

::example{name="input-group-label"}

### Tooltip

::example{name="input-group-tooltip"}

## API Reference

::api-reference
