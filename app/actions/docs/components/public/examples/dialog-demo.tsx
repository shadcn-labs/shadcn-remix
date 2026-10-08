import { css } from 'remix/component'

import { Button, buttonVariants } from '#app/ui/button.tsx'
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

const grid4 = css({ display: 'grid', gap: '1rem' })
const grid3 = css({ display: 'grid', gap: '0.75rem' })

export function DialogDemo() {
  return () => (
    <Dialog>
      <form>
        <DialogTrigger mix={buttonVariants({ variant: 'outline' })}>Open Dialog</DialogTrigger>
        <DialogContent mix={css({ '@media (min-width: 40rem)': { maxWidth: '425px' } })}>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <div mix={grid4}>
            <div mix={grid3}>
              <Label htmlFor="name-1">Name</Label>
              <Input id="name-1" name="name" defaultValue="Pedro Duarte" />
            </div>
            <div mix={grid3}>
              <Label htmlFor="username-1">Username</Label>
              <Input id="username-1" name="username" defaultValue="@peduarte" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose mix={buttonVariants({ variant: 'outline' })}>Cancel</DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
