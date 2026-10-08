import { buttonVariants } from '#app/ui/button.tsx'
import { Tooltip, TooltipContent, TooltipTrigger } from '#app/ui/tooltip.tsx'

export function TooltipDemo() {
  return () => (
    <Tooltip>
      <TooltipTrigger data-slot="button" mix={buttonVariants({ variant: 'outline' })}>
        Hover
      </TooltipTrigger>
      <TooltipContent>
        <p>Add to library</p>
      </TooltipContent>
    </Tooltip>
  )
}
