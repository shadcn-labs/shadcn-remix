import { Button } from '#app/ui/button.tsx'
import { GitBranchIcon } from '#app/ui/icons.tsx'

export function ButtonWithIcon() {
  return () => (
    <Button variant="outline" size="sm">
      <GitBranchIcon /> New Branch
    </Button>
  )
}
