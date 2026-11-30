import { clientEntry, css, on, type Handle } from 'remix/component'

import { Badge } from '../../ui/badge.tsx'
import { Button, buttonVariants } from '../../ui/button.tsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../ui/card.tsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog.tsx'
import { Field, FieldGroup, FieldLabel } from '../../ui/field.tsx'
import { Input } from '../../ui/input.tsx'
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from '../../ui/item.tsx'
import { Progress } from '../../ui/progress.tsx'
import { Separator } from '../../ui/separator.tsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../ui/table.tsx'
import { showcaseCard, showcaseCardContent, showcaseCardFooter, showcaseCardHeader } from './showcase-card.ts'

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const contributions = [
  { month: 'Nov', amount: 650, ink: 24 },
  { month: 'Dec', amount: 800, ink: 44 },
  { month: 'Jan', amount: 1100, ink: 58 },
  { month: 'Feb', amount: 900, ink: 73 },
  { month: 'Mar', amount: 1300, ink: 86 },
  { month: 'Apr', amount: 750, ink: 100 },
]
const highestContribution = Math.max(...contributions.map(({ amount }) => amount))
const contributionSummary = contributions.map(({ month, amount }) => `${month}: ${currency.format(amount)}`).join(', ')

const fullWidth = css({ width: '100%' })
const stack = css({ display: 'grid', gap: '0.75rem' })
const pair = css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' })
const spread = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  gap: '0.25rem 0.75rem',
})
const quiet = css({ color: 'var(--muted-foreground)', fontSize: '0.875rem' })
const figure = css({ fontSize: '2rem', fontVariantNumeric: 'tabular-nums' })
const value = css({ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' })
const totalCell = css({ textAlign: 'end', fontVariantNumeric: 'tabular-nums' })
const kicker = css({ fontSize: '0.625rem', textTransform: 'uppercase', letterSpacing: '0.08em' })
const chart = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
  gap: '0.625rem',
  height: '11rem',
})
const chartColumn = css({
  display: 'grid',
  gridTemplateRows: 'minmax(0, 1fr) auto',
  gap: '0.375rem',
  textAlign: 'center',
})
const bar = css({ alignSelf: 'end', borderRadius: 'calc(var(--radius) - 2px)' })
const chartLabel = css({ color: 'var(--muted-foreground)', fontSize: '0.75rem' })
const pendingDot = css({
  width: '0.375rem',
  height: '0.375rem',
  borderRadius: '50%',
  backgroundColor: 'var(--muted-foreground)',
})
const footerStack = css({ display: 'grid', gap: '0.5rem' })
const formFields = css({ gap: '1rem', '& [data-slot="input"]': { minWidth: 0 } })

export const ContributionHistory = clientEntry(import.meta.url, function ContributionHistory() {
  return () => (
    <Card mix={showcaseCard}>
      <CardHeader mix={showcaseCardHeader}>
        <CardTitle>Contribution History</CardTitle>
        <CardDescription>Last 6 months of activity</CardDescription>
      </CardHeader>
      <CardContent mix={[showcaseCardContent, stack]}>
        <div mix={chart} role="img" aria-label={`Monthly contributions: ${contributionSummary}`}>
          {contributions.map(({ month, amount, ink }) => (
            <div key={month} mix={chartColumn} aria-hidden="true">
              <div
                mix={bar}
                style={{
                  height: `${(amount / highestContribution) * 100}%`,
                  backgroundColor: `color-mix(in oklab, var(--foreground) ${ink}%, var(--card))`,
                }}
              />
              <span mix={chartLabel}>{month}</span>
            </div>
          ))}
        </div>
        <div mix={pair}>
          <Item variant="muted" size="sm">
            <ItemContent>
              <ItemDescription mix={kicker}>Upcoming</ItemDescription>
              <ItemTitle>May 2027</ItemTitle>
              <ItemDescription>Scheduled</ItemDescription>
            </ItemContent>
          </Item>
          <Item variant="muted" size="sm">
            <ItemContent>
              <ItemDescription mix={kicker}>Savings plan</ItemDescription>
              <ItemTitle>Accelerated</ItemTitle>
              <ItemDescription>Recurring</ItemDescription>
            </ItemContent>
          </Item>
        </div>
      </CardContent>
      <CardFooter mix={showcaseCardFooter}>
        <Dialog>
          <DialogTrigger mix={[buttonVariants(), fullWidth]}>View full report</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Contribution report</DialogTitle>
              <DialogDescription>Six months of contributions to your savings plan.</DialogDescription>
            </DialogHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Month</TableHead>
                  <TableHead mix={totalCell}>Contribution</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contributions.map(({ month, amount }) => (
                  <TableRow key={month}>
                    <TableCell>{month}</TableCell>
                    <TableCell mix={totalCell}>{currency.format(amount)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  )
})

const netRoyalties = 1248.75
const processingFee = 37.46
const claimable = currency.format(netRoyalties - processingFee)

export function ClaimableBalance() {
  return () => (
    <Card mix={showcaseCard}>
      <CardHeader mix={showcaseCardHeader}>
        <CardDescription>Claimable Balance</CardDescription>
        <CardTitle mix={figure}>{claimable}</CardTitle>
        <div>
          <Badge variant="outline">
            <span mix={pendingDot} /> Pending setup
          </Badge>
        </div>
      </CardHeader>
      <CardContent mix={showcaseCardContent}>
        <Item variant="muted" size="sm">
          <dl mix={[fullWidth, stack, quiet]}>
            <div mix={spread}>
              <dt>Net royalties</dt>
              <dd mix={value}>{currency.format(netRoyalties)}</dd>
            </div>
            <div mix={spread}>
              <dt>Processing fee</dt>
              <dd mix={value}>{currency.format(-processingFee)}</dd>
            </div>
            <div>
              <Separator mix={css({ marginBlockEnd: '0.75rem' })} />
              <div mix={spread}>
                <dt>Ready to claim</dt>
                <dd mix={value}>
                  <strong>{claimable} USD</strong>
                </dd>
              </div>
            </div>
          </dl>
        </Item>
      </CardContent>
      <CardFooter mix={showcaseCardFooter}>
        <CardDescription>
          Connect a bank account to receive eligible balances on the 15th of each month.
        </CardDescription>
      </CardFooter>
    </Card>
  )
}

const holdings = [
  { name: 'Vanguard', shares: 450, amount: 1842.1 },
  { name: 'S&P 500 VOO', shares: 112, amount: 928.4 },
  { name: 'Apple AAPL', shares: 85, amount: 340 },
]

export function DividendIncome() {
  return () => (
    <Card mix={showcaseCard}>
      <CardHeader mix={showcaseCardHeader}>
        <CardTitle>Q2 Dividend Income</CardTitle>
        <CardDescription>Quarterly payouts across your portfolio.</CardDescription>
      </CardHeader>
      <CardContent mix={showcaseCardContent}>
        <ItemGroup role="list" mix={stack}>
          {holdings.map(({ name, shares, amount }) => (
            <Item key={name} role="listitem" variant="muted" size="sm">
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
                <ItemDescription>{shares} shares</ItemDescription>
              </ItemContent>
              <span mix={value}>{currency.format(amount)}</span>
            </Item>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  )
}

export const NewMilestone = clientEntry(import.meta.url, function NewMilestone(handle: Handle) {
  let summary = ''

  return () => (
    <form
      mix={[
        on('submit', (event) => {
          event.preventDefault()
          let data = new FormData(event.currentTarget)
          let name = String(data.get('name')).trim()
          if (!name) return
          summary = `${name}: ${currency.format(Number(data.get('amount')))} by ${data.get('date')}.`
          handle.update()
        }),
        on('reset', () => {
          summary = ''
          handle.update()
        }),
      ]}
    >
      <Card mix={showcaseCard}>
        <CardHeader mix={showcaseCardHeader}>
          <CardTitle>Set a new milestone</CardTitle>
          <CardDescription>Set a target to keep your savings on track.</CardDescription>
        </CardHeader>
        <CardContent mix={showcaseCardContent}>
          <FieldGroup mix={formFields}>
            <Field>
              <FieldLabel htmlFor="home-goal-name">Goal name</FieldLabel>
              <Input id="home-goal-name" name="name" placeholder="e.g. New car" required pattern=".*\S.*" />
            </Field>
            <div mix={pair}>
              <Field>
                <FieldLabel htmlFor="home-goal-amount">Target amount</FieldLabel>
                <Input id="home-goal-amount" name="amount" type="number" min={1} defaultValue="15000" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="home-goal-date">Target date</FieldLabel>
                <Input id="home-goal-date" name="date" type="date" defaultValue="2027-12-31" required />
              </Field>
            </div>
          </FieldGroup>
        </CardContent>
        <CardFooter mix={[showcaseCardFooter, footerStack]}>
          <Button type="submit">Create goal</Button>
          <Button type="reset" variant="outline">
            Reset
          </Button>
          <p role="status" mix={css({ fontSize: '0.875rem', '&:empty': { display: 'none' } })}>
            {summary}
          </p>
        </CardFooter>
      </Card>
    </form>
  )
})

const initialPayout = 2500
const maximumPayout = 10_000

export const PayoutThreshold = clientEntry(import.meta.url, function PayoutThreshold(handle: Handle) {
  let amount = initialPayout

  return () => (
    <Card mix={showcaseCard}>
      <CardHeader mix={showcaseCardHeader}>
        <CardTitle>Payout Threshold</CardTitle>
        <CardDescription>Choose the balance that triggers a payout.</CardDescription>
      </CardHeader>
      <CardContent mix={[showcaseCardContent, stack]}>
        <Field>
          <FieldLabel htmlFor="home-payout-threshold">Minimum payout</FieldLabel>
          <Input
            id="home-payout-threshold"
            type="number"
            min={0}
            max={maximumPayout}
            defaultValue={initialPayout}
            mix={on('input', (event) => {
              amount = Math.min(maximumPayout, Math.max(0, event.currentTarget.valueAsNumber || 0))
              handle.update()
            })}
          />
        </Field>
        <Progress
          value={(amount / maximumPayout) * 100}
          aria-label="Payout threshold"
          getValueLabel={() => currency.format(amount)}
        />
        <div mix={[spread, quiet]}>
          <span>$0</span>
          <span>{currency.format(maximumPayout)}</span>
        </div>
      </CardContent>
    </Card>
  )
})
