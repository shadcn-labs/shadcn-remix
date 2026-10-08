import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'alert',
  title: 'Alert',
  description: 'Displays a callout for user attention.',
  usage: {
    imports: `import { Alert, AlertDescription, AlertTitle } from '#app/ui/alert.tsx'
import { InfoIcon } from '#app/ui/icons.tsx'`,
    code: `<Alert>
  <InfoIcon />
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>
    You can add components and dependencies to your app using the cli.
  </AlertDescription>
</Alert>`,
  },
  notes: [
    {
      title: 'Composition',
      body: 'Use the following composition to build an `Alert`. Place an icon as the first child to get the icon column:',
      code: `Alert
├── Icon
├── AlertTitle
└── AlertDescription`,
    },
  ],
  examples: [
    { name: 'alert-demo' },
    {
      name: 'alert-destructive',
      title: 'Destructive',
      description: 'Use `variant="destructive"` to create a destructive alert.',
    },
  ],
  api: [
    {
      name: 'Alert',
      description: 'Displays a callout for user attention. Renders a `<div role="alert">`.',
      props: [
        { name: 'variant', type: '"default" | "destructive"', default: '"default"' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
    { name: 'AlertTitle', description: 'The title of the alert.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'AlertDescription', description: 'The description or content of the alert.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
  ],
} satisfies ComponentDoc
