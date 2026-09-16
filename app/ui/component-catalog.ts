export const componentCategories = [
  'Inputs',
  'Layout',
  'Navigation',
  'Overlays',
  'Feedback',
  'Data Display',
] as const

export type ComponentCategory = (typeof componentCategories)[number]

export interface ComponentDoc {
  slug: string
  title: string
  description: string
  category: ComponentCategory
  exports: string[]
}

export const componentDocs: ComponentDoc[] = [
  {
    slug: 'accordion',
    title: 'Accordion',
    description: 'A vertically stacked set of interactive headings that reveal content.',
    category: 'Layout',
    exports: ['AccordionComponent', 'AccordionItem', 'AccordionTrigger', 'AccordionContent'],
  },
  {
    slug: 'alert',
    title: 'Alert',
    description: 'A callout for important contextual information.',
    category: 'Feedback',
    exports: ['Alert', 'AlertTitle', 'AlertDescription'],
  },
  {
    slug: 'avatar',
    title: 'Avatar',
    description: 'An image or fallback that represents a person or organization.',
    category: 'Data Display',
    exports: ['Avatar', 'AvatarImage', 'AvatarFallback'],
  },
  {
    slug: 'badge',
    title: 'Badge',
    description: 'A compact label for statuses, categories, and metadata.',
    category: 'Data Display',
    exports: ['Badge'],
  },
  {
    slug: 'breadcrumb',
    title: 'Breadcrumb',
    description: 'A path of links that shows the current page hierarchy.',
    category: 'Navigation',
    exports: ['Breadcrumb'],
  },
  {
    slug: 'button',
    title: 'Button',
    description: 'An accessible action control with consistent variants and sizes.',
    category: 'Inputs',
    exports: ['Button'],
  },
  {
    slug: 'card',
    title: 'Card',
    description: 'A composed surface for grouped content and actions.',
    category: 'Layout',
    exports: ['Card', 'CardHeader', 'CardTitle', 'CardDescription', 'CardContent', 'CardFooter'],
  },
  {
    slug: 'checkbox',
    title: 'Checkbox',
    description: 'A native boolean input styled with Remix UI.',
    category: 'Inputs',
    exports: ['Checkbox', 'CheckboxLabel'],
  },
  {
    slug: 'combobox',
    title: 'Combobox',
    description: 'A searchable input paired with an accessible option list.',
    category: 'Inputs',
    exports: ['ComboboxField', 'ComboboxOption'],
  },
  {
    slug: 'context-menu',
    title: 'Context Menu',
    description: 'A keyboard-accessible action menu opened from a context gesture.',
    category: 'Overlays',
    exports: ['ContextMenu', 'ContextMenuTrigger', 'ContextMenuItem', 'ContextMenuSeparator'],
  },
  {
    slug: 'dialog',
    title: 'Dialog',
    description: 'A modal surface built on the native dialog element.',
    category: 'Overlays',
    exports: ['Dialog', 'DialogTrigger', 'DialogContent', 'DialogHeader', 'DialogTitle', 'DialogDescription', 'DialogFooter', 'DialogClose'],
  },
  {
    slug: 'dropdown-menu',
    title: 'Dropdown Menu',
    description: 'A button-triggered menu with keyboard navigation and selection.',
    category: 'Overlays',
    exports: ['DropdownMenu', 'DropdownMenuItem', 'DropdownMenuSeparator'],
  },
  {
    slug: 'empty',
    title: 'Empty',
    description: 'A purposeful placeholder for an empty collection or missing result.',
    category: 'Feedback',
    exports: ['Empty'],
  },
  {
    slug: 'field',
    title: 'Field',
    description: 'A label, description, control, and validation message composition.',
    category: 'Inputs',
    exports: ['Field'],
  },
  {
    slug: 'hover-card',
    title: 'Hover Card',
    description: 'A rich preview shown when a trigger receives pointer or keyboard focus.',
    category: 'Overlays',
    exports: ['HoverCardRoot', 'HoverCardTrigger', 'HoverCardContent'],
  },
  {
    slug: 'input-group',
    title: 'Input Group',
    description: 'An input composed with leading or trailing inline content.',
    category: 'Inputs',
    exports: ['InputGroup', 'InputField'],
  },
  {
    slug: 'input',
    title: 'Input',
    description: 'A styled native text input that keeps browser form behavior.',
    category: 'Inputs',
    exports: ['Input'],
  },
  {
    slug: 'item',
    title: 'Item',
    description: 'A flexible row for icons, supporting text, and actions.',
    category: 'Layout',
    exports: ['Item', 'ItemIcon', 'ItemContent', 'ItemDescription', 'ItemAction'],
  },
  {
    slug: 'kbd',
    title: 'Kbd',
    description: 'A visual treatment for keyboard shortcuts and key names.',
    category: 'Data Display',
    exports: ['Kbd'],
  },
  {
    slug: 'label',
    title: 'Label',
    description: 'An accessible label for a form control.',
    category: 'Inputs',
    exports: ['Label'],
  },
  {
    slug: 'popover',
    title: 'Popover',
    description: 'An anchored, dismissible surface for compact supporting content.',
    category: 'Overlays',
    exports: ['PopoverRoot', 'PopoverTrigger', 'PopoverContent'],
  },
  {
    slug: 'progress',
    title: 'Progress',
    description: 'A visual and semantic indicator for task completion.',
    category: 'Feedback',
    exports: ['Progress'],
  },
  {
    slug: 'radio-group',
    title: 'Radio Group',
    description: 'A named set of native radio options with shared state.',
    category: 'Inputs',
    exports: ['RadioGroup', 'RadioItem'],
  },
  {
    slug: 'select',
    title: 'Select',
    description: 'A styled, keyboard-accessible single-value listbox.',
    category: 'Inputs',
    exports: ['SelectField', 'Option'],
  },
  {
    slug: 'separator',
    title: 'Separator',
    description: 'A semantic visual divider between groups of content.',
    category: 'Layout',
    exports: ['Separator'],
  },
  {
    slug: 'sheet',
    title: 'Sheet',
    description: 'A modal panel that enters from an edge of the viewport.',
    category: 'Overlays',
    exports: ['Sheet', 'SheetTrigger', 'SheetContent', 'SheetClose'],
  },
  {
    slug: 'sidebar',
    title: 'Sidebar',
    description: 'A structured navigation rail with grouped items and actions.',
    category: 'Navigation',
    exports: ['Sidebar', 'SidebarHeader', 'SidebarContent', 'SidebarFooter', 'SidebarGroup', 'SidebarGroupLabel', 'SidebarItem'],
  },
  {
    slug: 'skeleton',
    title: 'Skeleton',
    description: 'A loading placeholder that preserves the shape of pending content.',
    category: 'Feedback',
    exports: ['Skeleton'],
  },
  {
    slug: 'spinner',
    title: 'Spinner',
    description: 'A compact indeterminate loading indicator.',
    category: 'Feedback',
    exports: ['Spinner'],
  },
  {
    slug: 'switch',
    title: 'Switch',
    description: 'A native checkbox rendered as an immediate on-or-off control.',
    category: 'Inputs',
    exports: ['Switch'],
  },
  {
    slug: 'table',
    title: 'Table',
    description: 'A responsive composition for tabular data.',
    category: 'Data Display',
    exports: ['Table', 'TableHeader', 'TableBody', 'TableRow', 'TableHead', 'TableCell', 'TableCaption'],
  },
  {
    slug: 'tabs',
    title: 'Tabs',
    description: 'A keyboard-accessible set of mutually exclusive content panels.',
    category: 'Navigation',
    exports: ['TabsComponent', 'TabList', 'Tab', 'TabPanel'],
  },
  {
    slug: 'textarea',
    title: 'Textarea',
    description: 'A styled native multiline text input.',
    category: 'Inputs',
    exports: ['Textarea'],
  },
  {
    slug: 'toggle-group',
    title: 'Toggle Group',
    description: 'A coordinated set of single- or multi-select toggle buttons.',
    category: 'Inputs',
    exports: ['ToggleGroup', 'ToggleGroupItem'],
  },
  {
    slug: 'toggle',
    title: 'Toggle',
    description: 'A two-state button that communicates its pressed state.',
    category: 'Inputs',
    exports: ['Toggle'],
  },
  {
    slug: 'tooltip',
    title: 'Tooltip',
    description: 'A concise label shown on hover or keyboard focus.',
    category: 'Overlays',
    exports: ['TooltipRoot', 'TooltipTrigger', 'TooltipContent'],
  },
]

export function findComponentDoc(slug: string): ComponentDoc | undefined {
  return componentDocs.find((component) => component.slug === slug)
}
