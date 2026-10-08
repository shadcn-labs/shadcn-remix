import { css } from 'remix/component'

import { buttonVariants } from '#app/ui/button.tsx'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#app/ui/dialog.tsx'
import { Input } from '#app/ui/input.tsx'
import { Label } from '#app/ui/label.tsx'

const srOnly = css({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  borderWidth: 0,
})

export function DialogCloseButton() {
  return () => (
    <Dialog>
      <DialogTrigger mix={buttonVariants({ variant: 'outline' })}>Share</DialogTrigger>
      <DialogContent mix={css({ '@media (min-width: 40rem)': { maxWidth: '28rem' } })}>
        <DialogHeader>
          <DialogTitle>Share link</DialogTitle>
          <DialogDescription>Anyone who has this link will be able to view this.</DialogDescription>
        </DialogHeader>
        <div mix={css({ display: 'flex', alignItems: 'center', gap: '0.5rem' })}>
          <div mix={css({ display: 'grid', flex: '1 1 0%', gap: '0.5rem' })}>
            <Label htmlFor="link" mix={srOnly}>
              Link
            </Label>
            <Input id="link" defaultValue="https://ui.shadcn.com/docs/installation" readOnly />
          </div>
        </div>
        <DialogFooter mix={css({ '@media (min-width: 40rem)': { justifyContent: 'flex-start' } })}>
          <DialogClose type="button" mix={buttonVariants({ variant: 'secondary' })}>
            Close
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
