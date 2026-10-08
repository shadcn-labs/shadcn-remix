import { css } from 'remix/component'

import { buttonVariants } from '#app/ui/button.tsx'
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

const SHEET_SIDES = ['top', 'right', 'bottom', 'left'] as const

const row = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  alignItems: 'center',
  gap: '1rem',
})
const labelRight = css({ textAlign: 'right' })
const span3 = css({ gridColumn: 'span 3 / span 3' })

export function SheetSide() {
  return () => (
    <div mix={css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' })}>
      {SHEET_SIDES.map((side) => (
        <Sheet key={side}>
          <SheetTrigger mix={buttonVariants({ variant: 'outline' })}>{side}</SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Edit profile</SheetTitle>
              <SheetDescription>
                Make changes to your profile here. Click save when you&apos;re done.
              </SheetDescription>
            </SheetHeader>
            <div mix={css({ display: 'grid', gap: '1rem', paddingBlock: '1rem' })}>
              <div mix={row}>
                <Label htmlFor="name" mix={labelRight}>
                  Name
                </Label>
                <Input id="name" value="Pedro Duarte" mix={span3} />
              </div>
              <div mix={row}>
                <Label htmlFor="username" mix={labelRight}>
                  Username
                </Label>
                <Input id="username" value="@peduarte" mix={span3} />
              </div>
            </div>
            <SheetFooter>
              <SheetClose type="submit" mix={buttonVariants()}>
                Save changes
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}
