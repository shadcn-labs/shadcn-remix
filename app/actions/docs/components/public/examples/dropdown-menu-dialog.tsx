import { css, type Handle } from 'remix/component'

import { Button, buttonVariants } from '#app/ui/button.tsx'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '#app/ui/dialog.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '#app/ui/dropdown-menu.tsx'
import { Field, FieldGroup, FieldLabel } from '#app/ui/field.tsx'
import { MoreHorizontalIcon } from '#app/ui/icons.tsx'
import { Input } from '#app/ui/input.tsx'
import { Label } from '#app/ui/label.tsx'
import { Textarea } from '#app/ui/textarea.tsx'

const dialogWidth = css({ '@media (min-width: 40rem)': { maxWidth: '425px' } })

export function DropdownMenuDialog(handle: Handle) {
  let showNewDialog = false
  let showShareDialog = false

  return () => (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="Open menu" mix={buttonVariants({ variant: 'outline', size: 'icon-sm' })}>
          <MoreHorizontalIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent mix={css({ width: '10rem' })} align="end">
          <DropdownMenuLabel>File Actions</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem
              onSelect={() => {
                showNewDialog = true
                handle.update()
              }}
            >
              New File...
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => {
                showShareDialog = true
                handle.update()
              }}
            >
              Share...
            </DropdownMenuItem>
            <DropdownMenuItem disabled>Download</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <Dialog
        open={showNewDialog}
        onOpenChange={(open) => {
          showNewDialog = open
          handle.update()
        }}
      >
        <DialogContent mix={dialogWidth}>
          <DialogHeader>
            <DialogTitle>Create New File</DialogTitle>
            <DialogDescription>
              Provide a name for your new file. Click create when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup mix={css({ paddingBottom: '0.75rem' })}>
            <Field>
              <FieldLabel htmlFor="filename">File Name</FieldLabel>
              <Input id="filename" name="filename" placeholder="document.txt" />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose mix={buttonVariants({ variant: 'outline' })}>Cancel</DialogClose>
            <Button type="submit">Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={showShareDialog}
        onOpenChange={(open) => {
          showShareDialog = open
          handle.update()
        }}
      >
        <DialogContent mix={dialogWidth}>
          <DialogHeader>
            <DialogTitle>Share File</DialogTitle>
            <DialogDescription>Anyone with the link will be able to view this file.</DialogDescription>
          </DialogHeader>
          <FieldGroup mix={css({ paddingBlock: '0.75rem' })}>
            <Field>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" name="email" type="email" placeholder="shadcn@vercel.com" autoComplete="off" />
            </Field>
            <Field>
              <FieldLabel htmlFor="message">Message (Optional)</FieldLabel>
              <Textarea id="message" name="message" placeholder="Check out this file" />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose mix={buttonVariants({ variant: 'outline' })}>Cancel</DialogClose>
            <Button type="submit">Send Invite</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
