import { clientEntry, css, on, type Handle } from 'remix/component'

import { routes } from '../../routes.ts'
import { Avatar, AvatarFallback } from '../../ui/avatar.tsx'
import { Badge } from '../../ui/badge.tsx'
import { Button, buttonVariants } from '../../ui/button.tsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../ui/card.tsx'
import { Checkbox } from '../../ui/checkbox.tsx'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../ui/dialog.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../ui/dropdown-menu.tsx'
import {
  ArrowRightIcon,
  BlocksIcon,
  BookOpenIcon,
  ChevronUpIcon,
  DownloadIcon,
  FileTextIcon,
  PaletteIcon,
  PanelLeftIcon,
  SearchIcon,
} from '../../ui/icons.tsx'
import { InputGroup, InputGroupAddon, InputGroupInput } from '../../ui/input-group.tsx'
import { Item, ItemContent, ItemFooter, ItemGroup } from '../../ui/item.tsx'
import { Progress } from '../../ui/progress.tsx'
import { RadioGroup, RadioGroupItem } from '../../ui/radio-group.tsx'
import { Separator } from '../../ui/separator.tsx'
import { Switch } from '../../ui/switch.tsx'
import { Textarea } from '../../ui/textarea.tsx'
import { showcaseCard, showcaseCardContent, showcaseCardFooter, showcaseCardHeader } from './showcase-card.ts'

const stack = css({ display: 'grid', gap: '1rem' })
const fields = css({ display: 'grid', gap: '0.75rem' })
const row = css({ display: 'flex', alignItems: 'center', gap: '0.5rem' })
const wrap = css({ flexWrap: 'wrap' })
const controls = css({ marginInlineStart: 'auto', gap: '0.625rem' })
const horizontalRadio = css({ display: 'flex', gap: '0.625rem' })
const footerRow = css({ justifyContent: 'space-between' })
const messageField = css({ fieldSizing: 'fixed', resize: 'none' })
const actionButton = css({ paddingInlineEnd: 0, gap: '0.625rem' })
const actionIcon = css({
  display: 'grid',
  placeItems: 'center',
  width: '2rem',
  alignSelf: 'stretch',
  borderInlineStart: '1px solid var(--border)',
})
const preview = css({
  display: 'grid',
  gap: '0.5rem',
  padding: '1rem',
  borderRadius: 'var(--radius)',
  backgroundColor: 'var(--muted)',
  fontSize: '0.875rem',
  overflowWrap: 'anywhere',
})
const compactPreview = css({ padding: '0.625rem', gap: '0.25rem' })
const previewMessage = css({ whiteSpace: 'pre-wrap', maxHeight: '12rem', overflowY: 'auto' })
const mutedText = css({ color: 'var(--muted-foreground)' })

const initialDraft = {
  name: '',
  message: '',
  visibility: 'Private',
  emailAlerts: true,
  compact: true,
}

export const ComponentSampler = clientEntry(import.meta.url, function ComponentSampler(handle: Handle) {
  let draft = initialDraft
  let saved: typeof initialDraft | undefined

  function setDraft(next: typeof initialDraft) {
    draft = next
    handle.update()
  }

  return () => (
    <Card role="region" aria-label="Component sampler" mix={showcaseCard}>
      <CardContent mix={[showcaseCardContent, stack]}>
        <div mix={[row, wrap]}>
          <Button
            size="sm"
            mix={on('click', () => {
              saved = draft
              handle.update()
            })}
          >
            Save <ArrowRightIcon />
          </Button>
          <Button
            variant="secondary"
            size="sm"
            mix={on('click', () =>
              setDraft({ ...draft, name: 'Alex Morgan', message: 'Thanks for trying the component sampler!' }),
            )}
          >
            Sample
          </Button>
          <Button variant="outline" size="sm" mix={on('click', () => setDraft(initialDraft))}>
            Reset
          </Button>
        </div>

        <div mix={fields}>
          <InputGroup>
            <InputGroupInput
              aria-label="Name"
              placeholder="Name"
              value={draft.name}
              mix={on<HTMLInputElement, 'input'>('input', (event) =>
                setDraft({ ...draft, name: event.currentTarget.value }),
              )}
            />
            <InputGroupAddon align="inline-end" aria-hidden="true">
              <SearchIcon size={16} />
            </InputGroupAddon>
          </InputGroup>
          <Textarea
            aria-label="Message"
            placeholder="Message"
            rows={2}
            value={draft.message}
            mix={[
              messageField,
              on<HTMLTextAreaElement, 'input'>('input', (event) =>
                setDraft({ ...draft, message: event.currentTarget.value }),
              ),
            ]}
          />
        </div>

        <div mix={[row, wrap]}>
          <span role="status">
            <Badge>{saved === draft ? 'Saved' : 'Draft'}</Badge>
          </span>
          <Badge variant="secondary">Demo</Badge>
          <div mix={[row, controls]}>
            <RadioGroup
              aria-label="Message visibility"
              orientation="horizontal"
              value={draft.visibility}
              onValueChange={(visibility) => setDraft({ ...draft, visibility })}
              mix={horizontalRadio}
            >
              <RadioGroupItem value="Private" aria-label="Private" />
              <RadioGroupItem value="Public" aria-label="Public" />
            </RadioGroup>
            <Checkbox
              aria-label="Email alerts"
              checked={draft.emailAlerts}
              onCheckedChange={(checked) => setDraft({ ...draft, emailAlerts: checked === true })}
            />
            <Switch
              aria-label="Compact preview"
              size="sm"
              checked={draft.compact}
              onCheckedChange={(compact) => setDraft({ ...draft, compact })}
            />
          </div>
        </div>

        <div mix={[row, footerRow]}>
          <Dialog>
            <DialogTrigger mix={buttonVariants({ variant: 'outline', size: 'sm' })}>Dialog</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Message preview</DialogTitle>
                <DialogDescription>This draft is only visible in this demo.</DialogDescription>
              </DialogHeader>
              <div mix={[preview, draft.compact ? compactPreview : undefined]}>
                <strong>{draft.name.trim() || 'Unnamed draft'}</strong>
                <p mix={previewMessage}>{draft.message.trim() || 'No message yet.'}</p>
                <p mix={mutedText}>
                  {draft.visibility} · Email alerts {draft.emailAlerts ? 'on' : 'off'}
                </p>
              </div>
              <DialogFooter>
                <DialogClose mix={buttonVariants({ variant: 'outline' })}>Done</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <DropdownMenu>
            <DropdownMenuTrigger mix={[buttonVariants({ variant: 'outline', size: 'sm' }), actionButton]}>
              Quick actions
              <span mix={actionIcon}>
                <ChevronUpIcon />
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" side="top">
              <DropdownMenuLabel>Draft actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                disabled={!saved || saved === draft}
                onSelect={() => {
                  if (saved) setDraft(saved)
                }}
              >
                Restore saved draft
              </DropdownMenuItem>
              <DropdownMenuItem disabled={!draft.message} onSelect={() => setDraft({ ...draft, message: '' })}>
                Clear message
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  )
})

const navGroups = [
  {
    label: 'Explore',
    links: [
      { label: 'Overview', href: routes.docs.index.href(), Icon: BookOpenIcon },
      { label: 'Components', href: routes.docs.components.index.href(), Icon: BlocksIcon },
      { label: 'Theming', href: routes.docs.theming.href(), Icon: PaletteIcon },
    ],
  },
  {
    label: 'Guides',
    links: [
      { label: 'Installation', href: routes.docs.installation.href(), Icon: DownloadIcon },
      { label: 'Sidebar', href: routes.docs.components.show.href({ slug: 'sidebar' }), Icon: PanelLeftIcon },
      { label: 'Fields', href: routes.docs.components.show.href({ slug: 'field' }), Icon: FileTextIcon },
    ],
  },
]

const navGrid = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '0.5rem',
})
const navGroup = css({
  display: 'grid',
  gap: '0.25rem',
  minWidth: 0,
  borderRadius: 'var(--radius)',
  backgroundColor: 'var(--muted)',
  padding: '0.25rem',
})
const navLabel = css({ paddingInline: '0.375rem', fontSize: '0.75rem', fontWeight: 500 })
const navLink = css({
  justifyContent: 'flex-start',
  width: '100%',
  paddingInline: '0.375rem',
  gap: '0.375rem',
  fontSize: '0.75rem',
  '& > svg': { width: '0.875rem', height: '0.875rem' },
})

export function ShowcaseNavigation() {
  return () => (
    <Card mix={showcaseCard}>
      <CardContent mix={[showcaseCardContent, fields]}>
        <div mix={row}>
          <Avatar aria-hidden="true">
            <AvatarFallback>SR</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle>Shadcn Remix</CardTitle>
            <CardDescription>Documentation</CardDescription>
          </div>
        </div>
        <Separator />
        <nav aria-label="Documentation shortcuts" mix={navGrid}>
          {navGroups.map(({ label, links }) => (
            <div key={label} mix={navGroup}>
              <div mix={[navLabel, mutedText]}>{label}</div>
              <ul role="list">
                {links.map(({ label: linkLabel, href, Icon }) => (
                  <li key={href}>
                    <a href={href} mix={[buttonVariants({ variant: 'ghost', size: 'sm' }), navLink]}>
                      <Icon /> {linkLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </CardContent>
    </Card>
  )
}

const savingsGoals = [
  { label: 'Retirement', target: '$420,000', saved: '$273,000', percent: 65 },
  { label: 'Real Estate', target: '$85,000', saved: '$27,200', percent: 32 },
]
const goalList = css({ gap: '0.75rem' })
const goalItem = css({ flexDirection: 'column', alignItems: 'stretch', gap: '0.75rem' })
const goalContent = css({ gap: '0.625rem' })
const goalLabel = css({
  color: 'var(--muted-foreground)',
  fontSize: '0.75rem',
  fontWeight: 500,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
})
const goalAmount = css({ fontSize: '1.75rem', fontWeight: 600, fontVariantNumeric: 'tabular-nums', lineHeight: 1.1 })
const savedAmount = css({ fontWeight: 500, fontVariantNumeric: 'tabular-nums' })
const goalFooter = css({ justifyContent: 'center', textAlign: 'center' })

export function SavingsTargets() {
  return () => (
    <Card mix={showcaseCard}>
      <CardHeader mix={showcaseCardHeader}>
        <CardTitle>
          <h3>Savings Targets</h3>
        </CardTitle>
        <CardDescription>Track progress on your active savings goals.</CardDescription>
      </CardHeader>
      <CardContent mix={showcaseCardContent}>
        <ItemGroup mix={goalList}>
          {savingsGoals.map(({ label, target, saved, percent }) => (
            <Item key={label} role="listitem" variant="muted" size="sm" mix={goalItem}>
              <ItemContent mix={goalContent}>
                <span mix={goalLabel}>{label}</span>
                <span mix={goalAmount}>{target}</span>
                <Progress value={percent} aria-label={`${label} savings progress`} />
              </ItemContent>
              <ItemFooter>
                <span mix={mutedText}>{percent}% achieved</span>
                <span mix={savedAmount}>{saved}</span>
              </ItemFooter>
            </Item>
          ))}
        </ItemGroup>
      </CardContent>
      <CardFooter mix={[showcaseCardFooter, goalFooter]}>
        <CardDescription>You have not met your targets for this year.</CardDescription>
      </CardFooter>
    </Card>
  )
}
