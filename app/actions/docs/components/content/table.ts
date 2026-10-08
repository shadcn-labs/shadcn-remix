import type { ComponentDoc } from '../catalog.ts'

export default {
  slug: 'table',
  title: 'Table',
  description: 'A responsive table component.',
  usage: {
    imports: `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#app/ui/table.tsx'`,
    code: `<Table>
  <TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead mix={css({ width: '100px' })}>Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead mix={css({ textAlign: 'right' })}>Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell mix={css({ fontWeight: 500 })}>INV001</TableCell>
      <TableCell>Paid</TableCell>
      <TableCell>Credit Card</TableCell>
      <TableCell mix={css({ textAlign: 'right' })}>$250.00</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
  },
  notes: [
    {
      title: 'Composition',
      body: 'Use the following composition to build a `Table`:',
      code: `Table
├── TableCaption
├── TableHeader
│   └── TableRow
│       └── TableHead
├── TableBody
│   └── TableRow
│       └── TableCell
└── TableFooter
    └── TableRow
        └── TableCell`,
    },
  ],
  examples: [{ name: 'table-demo' }],
  api: [
    { name: 'Table', description: 'The `<table>`, wrapped in a horizontally scrollable container.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'TableHeader', description: '`<thead>`.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'TableBody', description: '`<tbody>`.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'TableFooter', description: '`<tfoot>`.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'TableRow', description: '`<tr>`. Set `data-state="selected"` to highlight it.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'TableHead', description: '`<th>`.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'TableCell', description: '`<td>`.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
    { name: 'TableCaption', description: '`<caption>`.', props: [{ name: 'mix', type: 'MixValue', description: 'Extra mixins, e.g. `css(...)`; applied last.' }] },
  ],
} satisfies ComponentDoc
