import {
  clientEntry,
  css,
  type Handle,
  type SerializableProps,
} from 'remix/ui'

import {
  AccordionComponent,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion.tsx'
import { Alert, AlertDescription, AlertTitle } from '../ui/alert.tsx'
import { Avatar, AvatarFallback } from '../ui/avatar.tsx'
import { Badge } from '../ui/badge.tsx'
import { Breadcrumb } from '../ui/breadcrumb.tsx'
import { Button } from '../ui/button.tsx'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card.tsx'
import { Checkbox, CheckboxLabel } from '../ui/checkbox.tsx'
import { ComboboxField, ComboboxOption } from '../ui/combobox.tsx'
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  MenuList,
} from '../ui/context-menu.tsx'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog.tsx'
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '../ui/dropdown-menu.tsx'
import { Empty } from '../ui/empty.tsx'
import { Field } from '../ui/field.tsx'
import {
  HoverCardContent,
  HoverCardRoot,
  HoverCardTrigger,
} from '../ui/hover-card.tsx'
import { InputField, InputGroup } from '../ui/input-group.tsx'
import { Input } from '../ui/input.tsx'
import { Item, ItemAction, ItemContent, ItemDescription, ItemIcon } from '../ui/item.tsx'
import { Kbd } from '../ui/kbd.tsx'
import { Label } from '../ui/label.tsx'
import { PopoverContent, PopoverRoot, PopoverTrigger } from '../ui/popover.tsx'
import { Progress } from '../ui/progress.tsx'
import { RadioGroup, RadioItem } from '../ui/radio-group.tsx'
import { Option, SelectField } from '../ui/select.tsx'
import { Separator } from '../ui/separator.tsx'
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '../ui/sheet.tsx'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarItem,
  SidebarItemIcon,
} from '../ui/sidebar.tsx'
import { Skeleton } from '../ui/skeleton.tsx'
import { Spinner } from '../ui/spinner.tsx'
import { Switch } from '../ui/switch.tsx'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table.tsx'
import { Tab, TabList, TabPanel, TabsComponent } from '../ui/tabs.tsx'
import { Textarea } from '../ui/textarea.tsx'
import { ToggleGroup, ToggleGroupItem } from '../ui/toggle-group.tsx'
import { Toggle } from '../ui/toggle.tsx'
import { TooltipContent, TooltipRoot, TooltipTrigger } from '../ui/tooltip.tsx'

interface ComponentPreviewProps extends SerializableProps {
  slug: string
}

const previewRootStyles = css({
  width: '100%',
  maxWidth: '620px',
  color: 'var(--foreground)',
})

const rowStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
})

const stackStyles = css({
  display: 'grid',
  gap: '14px',
  width: '100%',
  maxWidth: '460px',
  margin: '0 auto',
})

const mutedTextStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: '13px',
  lineHeight: 1.55,
})

const previewSurfaceStyles = css({
  padding: '18px',
  border: '1px solid var(--border)',
  borderRadius: '12px',
  backgroundColor: 'var(--card)',
})

const contextTargetStyles = css({
  display: 'grid',
  placeItems: 'center',
  width: '100%',
  minHeight: '150px',
  border: '1px dashed var(--border)',
  borderRadius: '12px',
  color: 'var(--muted-foreground)',
  fontSize: '13px',
  userSelect: 'none',
})

export const ComponentPreview = clientEntry(
  import.meta.url,
  function ComponentPreview(handle: Handle<ComponentPreviewProps>) {
    return () => {
      let example

      switch (handle.props.slug) {
        case 'accordion':
          example = (
            <div mix={stackStyles}>
              <AccordionComponent defaultValue="delivery">
                <AccordionItem value="delivery">
                  <AccordionTrigger>Is it server rendered?</AccordionTrigger>
                  <AccordionContent>Yes. The initial state is useful HTML before hydration.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="keyboard">
                  <AccordionTrigger>Does it support keyboards?</AccordionTrigger>
                  <AccordionContent>Arrow keys, Home, and End move between enabled triggers.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="styles">
                  <AccordionTrigger>Can I change the styles?</AccordionTrigger>
                  <AccordionContent>The component source lives in your app, so every layer is editable.</AccordionContent>
                </AccordionItem>
              </AccordionComponent>
            </div>
          )
          break
        case 'alert':
          example = (
            <div mix={stackStyles}>
              <Alert>
                <AlertTitle>Heads up</AlertTitle>
                <AlertDescription>Your project is using the Remix 3 component runtime.</AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <AlertTitle>Deployment failed</AlertTitle>
                <AlertDescription>Review the build output before trying again.</AlertDescription>
              </Alert>
            </div>
          )
          break
        case 'avatar':
          example = (
            <div mix={rowStyles}>
              <Avatar size="sm"><AvatarFallback>SR</AvatarFallback></Avatar>
              <Avatar><AvatarFallback>RM</AvatarFallback></Avatar>
              <Avatar size="lg"><AvatarFallback>UI</AvatarFallback></Avatar>
            </div>
          )
          break
        case 'badge':
          example = (
            <div mix={rowStyles}>
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Open source</Badge>
              <Badge variant="destructive">Failed</Badge>
            </div>
          )
          break
        case 'breadcrumb':
          example = (
            <Breadcrumb
              items={[
                { label: 'Docs', href: '/docs' },
                { label: 'Components', href: '/docs/components' },
                { label: 'Breadcrumb', current: true },
              ]}
            />
          )
          break
        case 'button':
          example = (
            <div mix={rowStyles}>
              <Button>Deploy</Button>
              <Button variant="secondary">Preview</Button>
              <Button variant="outline">Settings</Button>
              <Button variant="ghost">Cancel</Button>
              <Button variant="destructive">Delete</Button>
            </div>
          )
          break
        case 'card':
          example = (
            <div style={{ maxWidth: '360px', margin: '0 auto' }}>
              <Card>
                <CardHeader>
                  <CardTitle>Project ready</CardTitle>
                  <CardDescription>Your Remix app is configured and ready to deploy.</CardDescription>
                </CardHeader>
                <CardContent><Progress value={78} /></CardContent>
                <CardFooter><Button size="sm">Open project</Button></CardFooter>
              </Card>
            </div>
          )
          break
        case 'checkbox':
          example = (
            <div mix={stackStyles}>
              <CheckboxLabel htmlFor="preview-terms"><Checkbox id="preview-terms" /> Accept the terms</CheckboxLabel>
              <CheckboxLabel htmlFor="preview-news"><Checkbox id="preview-news" checked /> Product updates</CheckboxLabel>
              <CheckboxLabel htmlFor="preview-disabled"><Checkbox id="preview-disabled" disabled /> Disabled option</CheckboxLabel>
            </div>
          )
          break
        case 'combobox':
          example = (
            <div mix={stackStyles}>
              <ComboboxField name="framework" placeholder="Search a framework…">
                <ComboboxOption label="Remix" value="remix">Remix</ComboboxOption>
                <ComboboxOption label="React Router" value="react-router">React Router</ComboboxOption>
                <ComboboxOption label="Next.js" value="next">Next.js</ComboboxOption>
              </ComboboxField>
            </div>
          )
          break
        case 'context-menu':
          example = (
            <ContextMenu label="File actions">
              <ContextMenuTrigger><div mix={contextTargetStyles}>Right-click this area</div></ContextMenuTrigger>
              <MenuList>
                <ContextMenuItem name="rename">Rename</ContextMenuItem>
                <ContextMenuItem name="duplicate">Duplicate</ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem name="delete">Delete</ContextMenuItem>
              </MenuList>
            </ContextMenu>
          )
          break
        case 'dialog':
          example = (
            <div mix={rowStyles}>
              <Dialog>
                <DialogTrigger>Edit profile</DialogTrigger>
                <DialogContent ariaLabel="Edit profile">
                  <DialogHeader>
                    <DialogTitle>Edit profile</DialogTitle>
                    <DialogDescription>Update the name shown across your workspace.</DialogDescription>
                  </DialogHeader>
                  <Field label="Display name" htmlFor="dialog-name"><Input id="dialog-name" defaultValue="Remix user" /></Field>
                  <DialogFooter><DialogClose>Save changes</DialogClose></DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          )
          break
        case 'dropdown-menu':
          example = (
            <div mix={rowStyles}>
              <DropdownMenu label="Open menu">
                <DropdownMenuItem name="profile">Profile</DropdownMenuItem>
                <DropdownMenuItem name="billing">Billing</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem name="logout">Log out</DropdownMenuItem>
              </DropdownMenu>
            </div>
          )
          break
        case 'empty':
          example = (
            <div mix={previewSurfaceStyles}>
              <Empty title="No deployments yet" description="Create your first deployment to see it here." icon={<span aria-hidden="true">◇</span>}>
                <Button size="sm">New deployment</Button>
              </Empty>
            </div>
          )
          break
        case 'field':
          example = (
            <div mix={stackStyles}>
              <Field label="Project name" description="This is visible to your team." htmlFor="project-name">
                <Input id="project-name" placeholder="acme-dashboard" />
              </Field>
              <Field label="Repository" error="Choose an organization-owned repository." htmlFor="repository">
                <Input id="repository" defaultValue="personal/demo" />
              </Field>
            </div>
          )
          break
        case 'hover-card':
          example = (
            <div mix={rowStyles}>
              <HoverCardRoot>
                <HoverCardTrigger>@remix-run</HoverCardTrigger>
                <HoverCardContent>
                  <strong>Remix</strong>
                  <p mix={mutedTextStyles}>A batteries-included, web standards focused framework.</p>
                </HoverCardContent>
              </HoverCardRoot>
            </div>
          )
          break
        case 'input-group':
          example = (
            <div mix={stackStyles}>
              <InputGroup>
                <span aria-hidden="true" style={{ marginLeft: '12px', color: 'var(--muted-foreground)' }}>⌕</span>
                <InputField placeholder="Search components…" />
              </InputGroup>
            </div>
          )
          break
        case 'input':
          example = (
            <div mix={stackStyles}>
              <Input placeholder="Email address" />
              <Input defaultValue="hello@remix.run" />
              <Input placeholder="Disabled" disabled />
            </div>
          )
          break
        case 'item':
          example = (
            <div mix={[stackStyles, previewSurfaceStyles]}>
              <Item>
                <ItemIcon><span aria-hidden="true">◆</span></ItemIcon>
                <ItemContent><strong>Remix UI</strong><ItemDescription>Runtime primitives and selective hydration.</ItemDescription></ItemContent>
                <ItemAction><Badge variant="secondary">New</Badge></ItemAction>
              </Item>
              <Item>
                <ItemIcon><span aria-hidden="true">◇</span></ItemIcon>
                <ItemContent><strong>Open code</strong><ItemDescription>Components stay inside your application.</ItemDescription></ItemContent>
              </Item>
            </div>
          )
          break
        case 'kbd':
          example = (
            <div mix={rowStyles}>
              <span>Open search</span><Kbd>⌘</Kbd><Kbd>K</Kbd>
            </div>
          )
          break
        case 'label':
          example = (
            <div mix={stackStyles}>
              <Label htmlFor="label-email">Email address</Label>
              <Input id="label-email" placeholder="you@example.com" />
            </div>
          )
          break
        case 'popover':
          example = (
            <div mix={rowStyles}>
              <PopoverRoot>
                <PopoverTrigger>Open popover</PopoverTrigger>
                <PopoverContent>
                  <strong>Dimensions</strong>
                  <p mix={mutedTextStyles}>Set the width and height for this layer.</p>
                </PopoverContent>
              </PopoverRoot>
            </div>
          )
          break
        case 'progress':
          example = (
            <div mix={stackStyles}>
              <p mix={mutedTextStyles}>Deploying application… 68%</p>
              <Progress value={68} />
            </div>
          )
          break
        case 'radio-group':
          example = (
            <div mix={stackStyles}>
              <RadioGroup name="plan" value="pro">
                <RadioItem value="free">Free — for experiments</RadioItem>
                <RadioItem value="pro">Pro — for production apps</RadioItem>
                <RadioItem value="enterprise">Enterprise — for teams</RadioItem>
              </RadioGroup>
            </div>
          )
          break
        case 'select':
          example = (
            <div mix={stackStyles}>
              <SelectField label="Framework" placeholder="Select a framework" name="framework">
                <Option label="Remix" value="remix">Remix</Option>
                <Option label="React Router" value="react-router">React Router</Option>
                <Option label="Next.js" value="next">Next.js</Option>
              </SelectField>
            </div>
          )
          break
        case 'separator':
          example = (
            <div mix={[stackStyles, previewSurfaceStyles]}>
              <div><strong>shadcn/remix</strong><p mix={mutedTextStyles}>Open-code components for Remix 3.</p></div>
              <Separator />
              <div mix={rowStyles}><span>Docs</span><Separator orientation="vertical" /><span>Components</span><Separator orientation="vertical" /><span>Examples</span></div>
            </div>
          )
          break
        case 'sheet':
          example = (
            <div mix={rowStyles}>
              <Sheet>
                <SheetTrigger>Open sheet</SheetTrigger>
                <SheetContent side="right" ariaLabel="Project settings">
                  <h2>Project settings</h2>
                  <p mix={mutedTextStyles}>Configure the active Remix project.</p>
                  <div style={{ marginTop: '24px' }}><SheetClose>Done</SheetClose></div>
                </SheetContent>
              </Sheet>
            </div>
          )
          break
        case 'sidebar':
          example = (
            <div style={{ height: '320px', overflow: 'hidden', border: '1px solid var(--border)', borderRadius: '12px' }}>
              <Sidebar>
                <SidebarHeader><strong>Acme Inc.</strong></SidebarHeader>
                <SidebarContent>
                  <SidebarGroup>
                    <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                    <SidebarItem active><SidebarItemIcon>⌂</SidebarItemIcon>Overview</SidebarItem>
                    <SidebarItem><SidebarItemIcon>◇</SidebarItemIcon>Deployments</SidebarItem>
                    <SidebarItem><SidebarItemIcon>⚙</SidebarItemIcon>Settings</SidebarItem>
                  </SidebarGroup>
                </SidebarContent>
                <SidebarFooter><SidebarItem>RM Remix user</SidebarItem></SidebarFooter>
              </Sidebar>
            </div>
          )
          break
        case 'skeleton':
          example = (
            <div mix={stackStyles}>
              <div mix={rowStyles} style={{ justifyContent: 'flex-start' }}>
                <Skeleton width="48px" height="48px" />
                <div style={{ flex: 1, display: 'grid', gap: '8px' }}>
                  <Skeleton width="55%" height="14px" />
                  <Skeleton height="12px" />
                </div>
              </div>
              <Skeleton height="120px" />
            </div>
          )
          break
        case 'spinner':
          example = (
            <div mix={rowStyles}>
              <Spinner size="sm" /><Spinner /><Spinner size="lg" />
            </div>
          )
          break
        case 'switch':
          example = (
            <div mix={stackStyles}>
              <CheckboxLabel htmlFor="switch-airplane"><Switch id="switch-airplane" defaultChecked ariaLabel="Airplane mode" /> Airplane mode</CheckboxLabel>
              <CheckboxLabel htmlFor="switch-sync"><Switch id="switch-sync" size="sm" ariaLabel="Background sync" /> Background sync</CheckboxLabel>
            </div>
          )
          break
        case 'table':
          example = (
            <Table>
              <TableCaption>Recent deployments</TableCaption>
              <TableHeader><TableRow><TableHead>Project</TableHead><TableHead>Status</TableHead><TableHead>Region</TableHead></TableRow></TableHeader>
              <TableBody>
                <TableRow><TableCell>docs</TableCell><TableCell><Badge variant="secondary">Ready</Badge></TableCell><TableCell>iad1</TableCell></TableRow>
                <TableRow><TableCell>dashboard</TableCell><TableCell><Badge variant="outline">Building</Badge></TableCell><TableCell>sfo1</TableCell></TableRow>
                <TableRow><TableCell>api</TableCell><TableCell><Badge variant="secondary">Ready</Badge></TableCell><TableCell>fra1</TableCell></TableRow>
              </TableBody>
            </Table>
          )
          break
        case 'tabs':
          example = (
            <div mix={stackStyles}>
              <TabsComponent defaultActiveTab="overview">
                <TabList ariaLabel="Project sections">
                  <Tab name="overview">Overview</Tab><Tab name="analytics">Analytics</Tab><Tab name="settings">Settings</Tab>
                </TabList>
                <TabPanel name="overview">A server-rendered overview of the current project.</TabPanel>
                <TabPanel name="analytics">Analytics appear here when this tab is active.</TabPanel>
                <TabPanel name="settings">Project configuration and environment values.</TabPanel>
              </TabsComponent>
            </div>
          )
          break
        case 'textarea':
          example = (
            <div mix={stackStyles}>
              <Label htmlFor="preview-message">Message</Label>
              <Textarea id="preview-message" placeholder="Tell us what you are building…" rows={4} />
            </div>
          )
          break
        case 'toggle-group':
          example = (
            <div mix={rowStyles}>
              <ToggleGroup type="multiple" defaultValue={['bold']}>
                <ToggleGroupItem value="bold">B</ToggleGroupItem>
                <ToggleGroupItem value="italic"><em>I</em></ToggleGroupItem>
                <ToggleGroupItem value="underline"><u>U</u></ToggleGroupItem>
              </ToggleGroup>
            </div>
          )
          break
        case 'toggle':
          example = (
            <div mix={rowStyles}>
              <Toggle defaultPressed>B</Toggle>
              <Toggle variant="outline"><em>I</em></Toggle>
              <Toggle variant="outline"><u>U</u></Toggle>
            </div>
          )
          break
        case 'tooltip':
          example = (
            <div mix={rowStyles}>
              <TooltipRoot>
                <TooltipTrigger><Button variant="outline" size="icon">＋</Button></TooltipTrigger>
                <TooltipContent>Add component</TooltipContent>
              </TooltipRoot>
            </div>
          )
          break
        default:
          example = <p mix={mutedTextStyles}>Preview unavailable.</p>
      }

      return <div mix={previewRootStyles}>{example}</div>
    }
  },
)
