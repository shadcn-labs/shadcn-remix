import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'progress',
  title: 'Progress',
  description:
    'Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.',
  links: [
    { label: 'Docs', href: 'https://www.radix-ui.com/docs/primitives/components/progress' },
    { label: 'API Reference', href: 'https://www.radix-ui.com/docs/primitives/components/progress#api-reference' },
  ],
  usage: {
    imports: "import { Progress } from '#app/ui/progress.tsx'",
    code: '<Progress value={33} />',
  },
  examples: [{ name: 'progress-demo' }],
  api: [
    {
      name: 'Progress',
      description: 'A `role="progressbar"` track with an indicator.',
      props: [
        { name: 'value', type: 'number | null', description: 'Omit or pass `null` for an indeterminate state.' },
        { name: 'max', type: 'number', default: '100' },
        { name: 'getValueLabel', type: '(value: number, max: number) => string', description: 'Accessible value text. Defaults to the rounded percentage.' },
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
