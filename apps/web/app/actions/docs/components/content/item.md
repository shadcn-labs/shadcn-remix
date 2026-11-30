---
title: Item
description: 'A versatile component for displaying content with media, title, description, and actions.'
registryDependencies:
  - separator
api:
  - name: ItemGroup
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: ItemSeparator
    props:
      - name: orientation
        type: '"horizontal" | "vertical"'
      - name: decorative
        type: boolean
        description: When `true` (default) the separator is purely visual (`role="none"`); when `false` it is exposed to assistive technology as `role="separator"`.
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: Item
    props:
      - name: mix
        type: MixValue
      - name: href
        type: string
      - name: target
        type: string
      - name: rel
        type: string
      - name: variant
        type: ItemVariant
        default: '"default"'
      - name: size
        type: ItemSize
        default: '"default"'
  - name: ItemMedia
    props:
      - name: variant
        type: ItemMediaVariant
        default: '"default"'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: ItemContent
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: ItemTitle
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: ItemDescription
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: ItemActions
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: ItemHeader
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: ItemFooter
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="item-demo"}

## Installation

::component-install

## Usage

```tsx
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '#app/ui/item.tsx'
```

```tsx
<Item>
  <ItemMedia variant="icon">
    <Icon />
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Title</ItemTitle>
    <ItemDescription>Description</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button>Action</Button>
  </ItemActions>
</Item>
```

## Examples

### Variant

Use the `variant` prop to change the visual style of the item.

::example{name="item-variant"}

### Size

Use the `size` prop to change the size of the item. Available sizes are `default`, `sm`, and `xs`.

::example{name="item-size"}

### Icon

Use `ItemMedia` with `variant="icon"` to display an icon.

::example{name="item-icon"}

### Avatar

You can use `ItemMedia` with `variant="avatar"` to display an avatar.

::example{name="item-avatar"}

### Image

Use `ItemMedia` with `variant="image"` to display an image.

::example{name="item-image"}

### Group

Use `ItemGroup` to group related items together.

::example{name="item-group"}

### Header

Use `ItemHeader` to add a header above the item content.

::example{name="item-header"}

### Link

Pass `href` to render the item as a link. The hover and focus states are applied to the anchor element.

::example{name="item-link"}

### Dropdown

::example{name="item-dropdown"}

## API Reference

::api-reference
