import { css } from 'remix/component'

import { Button, buttonVariants } from '#app/ui/button.tsx'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '#app/ui/empty.tsx'
import { ArrowUpRightIcon, FolderCodeIcon } from '#app/ui/icons.tsx'

const actionsStyles = css({ display: 'flex', gap: '0.5rem' })
const learnMoreStyles = css({ color: 'var(--muted-foreground)' })

export function EmptyDemo() {
  return () => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderCodeIcon />
        </EmptyMedia>
        <EmptyTitle>No Projects Yet</EmptyTitle>
        <EmptyDescription>
          You haven&apos;t created any projects yet. Get started by creating your first project.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div mix={actionsStyles}>
          <Button>Create Project</Button>
          <Button variant="outline">Import Project</Button>
        </div>
      </EmptyContent>
      <a href="#" mix={[buttonVariants({ variant: 'link', size: 'sm' }), learnMoreStyles]}>
        Learn More <ArrowUpRightIcon />
      </a>
    </Empty>
  )
}
