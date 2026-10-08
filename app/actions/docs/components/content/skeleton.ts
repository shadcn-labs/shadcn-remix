import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'skeleton',
  title: 'Skeleton',
  description: 'Use to show a placeholder while content is loading.',
  usage: {
    imports: `import { css } from 'remix/component'

import { Skeleton } from '#app/ui/skeleton.tsx'`,
    code: `<Skeleton mix={css({ height: '20px', width: '100px', borderRadius: '9999px' })} />`,
  },
  examples: [
    { name: 'skeleton-demo' },
    { name: 'skeleton-card', title: 'Card', description: 'styleName="radix-nova"' },
  ],
  api: [
    {
      name: 'Skeleton',
      props: [
        { name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' },
      ],
    },
  ],
} satisfies ComponentDoc
