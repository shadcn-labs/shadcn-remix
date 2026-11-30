---
title: Avatar
description: An image element with a fallback for representing the user.
api:
  - name: Avatar
    description: The root `<span>` that wraps the avatar image and fallback.
    props:
      - name: size
        type: '"default" | "sm" | "lg"'
        default: '"default"'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: AvatarImage
    description: The avatar `<img>`. Renders only after the image has loaded.
    props:
      - name: src
        type: string
      - name: alt
        type: string
      - name: onLoadingStatusChange
        type: '(status: "idle" | "loading" | "loaded" | "error") => void'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: AvatarFallback
    description: Rendered while the image is loading or when it fails to load.
    props:
      - name: delayMs
        type: number
        description: 'Delay before rendering, to avoid a flash for fast-loading images.'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: AvatarBadge
    description: A badge indicator at the bottom right of the avatar.
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: AvatarGroup
    description: A group of overlapping avatars.
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: AvatarGroupCount
    description: A count indicator in an avatar group.
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="avatar-demo"}

## Installation

::component-install

## Usage

```tsx
import { Avatar, AvatarFallback, AvatarImage } from '#app/ui/avatar.tsx'
```

```tsx
<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>
```

## Composition

Use the following composition to build an `Avatar`:

```tsx
Avatar
├── AvatarImage
├── AvatarFallback
└── AvatarBadge

AvatarGroup
├── Avatar
└── AvatarGroupCount
```

## API Reference

::api-reference
