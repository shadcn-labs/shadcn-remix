---
title: Hover Card
description: For sighted users to preview content available behind a link.
registryDependencies:
  - popover
api:
  - name: HoverCard
    props:
      - name: open
        type: boolean
      - name: defaultOpen
        type: boolean
      - name: onOpenChange
        type: '((open: boolean) => void)'
      - name: openDelay
        type: number
      - name: closeDelay
        type: number
  - name: HoverCardTrigger
    description: Renders an anchor. Use `href` for the destination and `mix` to style the link.
    props:
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
  - name: HoverCardContent
    props:
      - name: side
        type: Side
        default: '"bottom"'
      - name: align
        type: Align
        default: '"center"'
      - name: sideOffset
        type: number
        default: '4'
      - name: alignOffset
        type: number
        default: '0'
      - name: mix
        type: MixValue
        description: 'Extra mixins, e.g. `css(...)`; applied last.'
---

::example{name="hover-card-demo"}

## Installation

::component-install

## Usage

```tsx
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '#app/ui/hover-card.tsx'
```

```tsx
<HoverCard>
  <HoverCardTrigger>Hover</HoverCardTrigger>
  <HoverCardContent>
    The React Framework – created and maintained by @vercel.
  </HoverCardContent>
</HoverCard>
```

## API Reference

::api-reference
