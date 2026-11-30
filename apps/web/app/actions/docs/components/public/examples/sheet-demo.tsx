import { css } from 'remix/component'

import { Button, buttonVariants } from '#app/ui/button.tsx'
import { Input } from '#app/ui/input.tsx'
import { Label } from '#app/ui/label.tsx'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '#app/ui/sheet.tsx'

const field = css({ display: 'grid', gap: '0.75rem' })

export function SheetDemo() {
  return () => (
    <Sheet>
      <SheetTrigger mix={buttonVariants({ variant: 'outline' })}>Open</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </SheetDescription>
        </SheetHeader>
        <div
          mix={css({
            display: 'grid',
            flex: '1 1 0%',
            gridAutoRows: 'min-content',
            gap: '1.5rem',
            paddingInline: '1rem',
          })}
        >
          <div mix={field}>
            <Label htmlFor="sheet-demo-name">Name</Label>
            <Input id="sheet-demo-name" defaultValue="Pedro Duarte" />
          </div>
          <div mix={field}>
            <Label htmlFor="sheet-demo-username">Username</Label>
            <Input id="sheet-demo-username" defaultValue="@peduarte" />
          </div>
        </div>
        <SheetFooter>
          <Button type="submit">Save changes</Button>
          <SheetClose mix={buttonVariants({ variant: 'outline' })}>Close</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
