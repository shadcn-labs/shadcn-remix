import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'sidebar',
  title: 'Sidebar',
  description: 'A composable, themeable and customizable sidebar component.',
  registryDependencies: ['button', 'icons', 'input', 'separator', 'sheet', 'skeleton', 'tooltip'],
  usage: {
    imports: `import { clientEntry, type Handle, type RemixNode } from 'remix/component'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '#app/ui/sidebar.tsx'`,
    code: `function AppSidebar() {
  return () => (
    <Sidebar>
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup />
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}

export const Layout = clientEntry(import.meta.url, function Layout(handle: Handle<{ children?: RemixNode }>) {
  return () => (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <SidebarTrigger />
        {handle.props.children}
      </SidebarInset>
    </SidebarProvider>
  )
})`,
  },
  examples: [
    { name: 'sidebar-demo' },
  ],
  api: [
    {
      name: 'SidebarProvider',
      props: [
        { name: 'defaultOpen', type: 'boolean' },
        { name: 'open', type: 'boolean' },
        { name: 'onOpenChange', type: '((open: boolean) => void)' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'Sidebar',
      props: [
        { name: 'side', type: 'SidebarSide', default: '"left"' },
        { name: 'variant', type: 'SidebarVariant', default: '"sidebar"' },
        { name: 'collapsible', type: 'SidebarCollapsible', default: '"offcanvas"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarTrigger',
      props: [
        { name: 'variant', type: 'ButtonVariant' },
        { name: 'size', type: 'ButtonSize' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarRail',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarInset',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarInput',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarHeader',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarFooter',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarSeparator',
      props: [
        { name: 'orientation', type: '"horizontal" | "vertical"' },
        { name: 'decorative', type: 'boolean', description: 'When `true` (default) the separator is purely visual (`role="none"`); when `false` it is exposed to assistive technology as `role="separator"`.' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarContent',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarGroup',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarGroupLabel',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarGroupAction',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarGroupContent',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarMenu',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarMenuItem',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarMenuButton',
      props: [
        { name: 'mix', type: 'MixValue' },
        { name: 'href', type: 'string', description: 'Renders an `<a>` instead of a `<button>` (shadcn\'s `asChild` with a link).' },
        { name: 'target', type: 'string' },
        { name: 'rel', type: 'string' },
        { name: 'tooltip', type: 'string | TooltipContentProps', description: 'Shown to the right of the button while the sidebar is collapsed to icons.' },
        { name: 'variant', type: 'SidebarMenuButtonVariant', default: '"default"' },
        { name: 'size', type: 'SidebarMenuButtonSize', default: '"default"' },
        { name: 'isActive', type: 'boolean', default: 'false' },
      ],
    },
    {
      name: 'SidebarMenuAction',
      props: [
        { name: 'showOnHover', type: 'boolean', default: 'false' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarMenuBadge',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarMenuSkeleton',
      props: [
        { name: 'showIcon', type: 'boolean', default: 'false' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarMenuSub',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarMenuSubItem',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'SidebarMenuSubButton',
      props: [
        { name: 'size', type: 'SidebarMenuSubButtonSize', default: '"md"' },
        { name: 'isActive', type: 'boolean', default: 'false' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
