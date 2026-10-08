import { Button } from '#app/ui/button.tsx'
import { CircleFadingArrowUpIcon } from '#app/ui/icons.tsx'

export function ButtonIcon() {
  return () => (
    <Button variant="outline" size="icon" aria-label="Upgrade">
      <CircleFadingArrowUpIcon />
    </Button>
  )
}
