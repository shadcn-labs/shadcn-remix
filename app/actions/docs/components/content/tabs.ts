import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'tabs',
  title: 'Tabs',
  description:
    'A set of layered sections of content—known as tab panels—that are displayed one at a time.',
  dependencies: ['@remix-run/ui'],
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/tabs' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/tabs#api-reference' },
  ],
  usage: {
    imports: "import { Tabs, TabsContent, TabsList, TabsTrigger } from '#app/ui/tabs.tsx'",
    code: `<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Make changes to your account here.</TabsContent>
  <TabsContent value="password">Change your password here.</TabsContent>
</Tabs>`,
  },
  notes: [
    {
      title: 'Composition',
      body: 'Use the following composition to build `Tabs`:',
      code: `Tabs
├── TabsList
│   └── TabsTrigger
└── TabsContent`,
    },
  ],
  examples: [{ name: 'tabs-demo' }],
  api: [
    {
      name: 'Tabs',
      description: 'Root `<div>`. Arrow keys along the orientation, Home and End move focus and activate tabs.',
      props: [
        { name: 'value', type: 'string', description: 'Controlled active tab.' },
        { name: 'defaultValue', type: 'string', description: 'Active tab on first render when uncontrolled. Defaults to the first enabled tab.' },
        { name: 'onValueChange', type: '(value: string) => void' },
        { name: 'orientation', type: '"horizontal" | "vertical"', default: '"horizontal"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'TabsList',
      description: 'The `role="tablist"` container.',
      props: [{ name: 'variant', type: '"default" | "line"', default: '"default"' }, { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }],
    },
    {
      name: 'TabsTrigger',
      description: 'A `role="tab"` `<button>` with `data-state="active" | "inactive"`.',
      props: [
        { name: 'value', type: 'string', description: 'The tab this trigger activates. Required.' },
        { name: 'disabled', type: 'boolean', default: 'false' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    {
      name: 'TabsContent',
      description: 'The `role="tabpanel"` for a tab; hidden while inactive.',
      props: [{ name: 'value', type: 'string', description: 'The tab this panel belongs to. Required.' }, { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }],
    },
    {
      name: 'tabsListVariants',
      description: 'Returns the tabs list styles as a mix for any element.',
      props: [{ name: 'variant', type: '"default" | "line"', default: '"default"' }],
    },
  ],
} satisfies ComponentDoc
