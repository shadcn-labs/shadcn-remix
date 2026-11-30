---
title: Empty
description: Use the Empty component to display an empty state.
api:
  - name: Empty
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: EmptyHeader
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: EmptyMedia
    props:
      - name: variant
        type: EmptyMediaVariant
        default: '"default"'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: EmptyTitle
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: EmptyDescription
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: EmptyContent
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="empty-demo"}

## Installation

::component-install

## Usage

```tsx
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '#app/ui/empty.tsx'
```

```tsx
<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon">
      <Icon />
    </EmptyMedia>
    <EmptyTitle>No data</EmptyTitle>
    <EmptyDescription>No data found</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button>Add data</Button>
  </EmptyContent>
</Empty>
```

## Examples

### Outline

Use the `border` utility class to create an outline empty state.

::example{name="empty-outline"}

### Background

Use the `bg-*` and `bg-gradient-*` utilities to add a background to the empty state.

::example{name="empty-background"}

### Avatar

Use the `EmptyMedia` component to display an avatar in the empty state.

::example{name="empty-avatar"}

### Avatar Group

Use the `EmptyMedia` component to display an avatar group in the empty state.

::example{name="empty-avatar-group"}

### InputGroup

You can add an `InputGroup` component to the `EmptyContent` component.

::example{name="empty-input-group"}

### Icon

::example{name="empty-icon"}

## API Reference

::api-reference
