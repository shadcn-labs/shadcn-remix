import { clientEntry, css, on, ref, type Handle } from 'remix/component'

import { Button } from '../../ui/button.tsx'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../ui/card.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../ui/dropdown-menu.tsx'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '../../ui/empty.tsx'
import {
  ArrowUpIcon,
  GlobeIcon,
  ImageIcon,
  MessageCircleDashedIcon,
  PaperclipIcon,
  PlusIcon,
  RotateCwIcon,
  TelescopeIcon,
} from '../../ui/icons.tsx'
import { InputGroup, InputGroupAddon, InputGroupButton, inputGroupButtonVariants } from '../../ui/input-group.tsx'
import { showcaseCard, showcaseCardContent, showcaseCardFooter, showcaseCardHeader } from './showcase-card.ts'

// shadcn-cssinjs `MessageScrollerDemo`: a read-only chat that plays a scripted conversation.

const TURNS = [
  {
    user: 'I’m building a chat for our app and the scroll behavior is driving me nuts. Every time the AI streams a reply, the whole thread jumps around.',
    assistant:
      'That’s the classic streaming scroll problem. Wrap your message list in MessageScroller and turn on autoScroll. The viewport pins to the bottom as tokens arrive, while preserving the reader’s position when they scroll up.',
  },
  {
    user: 'Okay, but when someone sends a new message the view still feels jarring — like the whole conversation reloads from the top.',
    assistant:
      'Turn anchoring fixes that. The latest exchange settles into view without snapping the entire conversation back to the document top.',
  },
  {
    user: 'And if they’ve scrolled up to re-read an older answer? I don’t want to yank them back down.',
    assistant:
      'Auto-scroll only runs while the viewport is already pinned to the bottom. Scrolling up deliberately opts out until the reader returns to the newest message.',
  },
  {
    user: 'Last one — does this work with assistive tech?',
    assistant:
      'Yes. New messages are exposed through a live log, and every scroll or send control remains a real keyboard-accessible button.',
  },
]

/** Delay before the scripted assistant reply appears. */
const REPLY_DELAY_MS = 600

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const card = css({ gap: 0, height: '35rem', width: '100%', maxWidth: '24rem', marginInline: 'auto' })
const header = css({ borderBottomWidth: '1px', paddingBottom: 'var(--card-spacing)' })
const content = css({ flex: '1 1 0%', overflow: 'hidden', padding: 0 })
const fullHeight = css({ height: '100%' })
const log = css({
  display: 'flex',
  height: '100%',
  flexDirection: 'column',
  gap: '1rem',
  overflowY: 'auto',
  padding: '1.5rem',
})
const bubble = css({
  borderRadius: '0.75rem',
  paddingInline: '0.75rem',
  paddingBlock: '0.5rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
})
const userBubble = css({
  marginLeft: 'auto',
  maxWidth: '85%',
  backgroundColor: 'var(--primary)',
  color: 'var(--primary-foreground)',
})
const assistantBubble = css({ maxWidth: '90%', backgroundColor: 'var(--muted)' })
const thinking = css({ color: 'var(--muted-foreground)' })
const footer = css({ flexDirection: 'column', gap: '0.5rem' })
const form = css({ width: '100%' })
const draft = css({
  height: '3.5rem',
  width: '100%',
  paddingInline: '0.75rem',
  paddingBlock: '0.625rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
})
const draftText = css({
  display: '-webkit-box',
  overflow: 'hidden',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: '2',
  opacity: 0.6,
  '&[data-ready="true"]': { opacity: 1 },
})
const addon = css({ paddingTop: '0.25rem' })
const menu = css({ width: '11rem' })
const sendButton = css({ marginLeft: 'auto' })

export const MessageScrollerDemo = clientEntry(import.meta.url, function MessageScrollerDemo(handle: Handle) {
  let messages: Message[] = []
  let busy = false
  let viewport: HTMLElement | null = null
  let timer: number | undefined

  handle.signal.addEventListener('abort', () => clearTimeout(timer))

  let render = async () => {
    await handle.update()
    viewport?.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' })
  }

  let reset = () => {
    clearTimeout(timer)
    busy = false
    messages = []
    void handle.update()
  }

  let sendNext = () => {
    let turn = TURNS[messages.length / 2]
    if (!turn || busy) return
    busy = true
    messages = [...messages, { role: 'user', content: turn.user }]
    void render()
    timer = window.setTimeout(() => {
      messages = [...messages, { role: 'assistant', content: turn.assistant }]
      busy = false
      void render()
    }, REPLY_DELAY_MS)
  }

  return () => {
    let nextTurn = busy ? undefined : TURNS[messages.length / 2]
    let queued = TURNS[Math.floor(messages.length / 2)]
    return (
      <Card mix={[showcaseCard, card]}>
        <CardHeader mix={[showcaseCardHeader, header]}>
          <CardTitle>New Chat</CardTitle>
          <CardDescription>How can I help you today?</CardDescription>
          <CardAction>
            <Button
              aria-label="Reset conversation"
              disabled={busy}
              size="icon"
              variant="outline"
              mix={on('click', reset)}
            >
              <RotateCwIcon />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent mix={[showcaseCardContent, content]}>
          {messages.length === 0 ? (
            <Empty mix={fullHeight}>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <MessageCircleDashedIcon />
                </EmptyMedia>
                <EmptyTitle>Morning, shadcn!</EmptyTitle>
                <EmptyDescription>
                  What are we working on today? Press send to start a new conversation
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <div
              role="log"
              aria-live="polite"
              aria-busy={busy ? 'true' : 'false'}
              mix={[log, ref((node) => (viewport = node))]}
            >
              {messages.map((message) => (
                <div mix={[bubble, message.role === 'user' ? userBubble : assistantBubble]}>{message.content}</div>
              ))}
              {busy ? <div mix={[bubble, assistantBubble, thinking]}>Thinking…</div> : null}
            </div>
          )}
        </CardContent>
        <CardFooter mix={[showcaseCardFooter, footer]}>
          <form
            mix={[
              form,
              on('submit', (event) => {
                event.preventDefault()
                sendNext()
              }),
            ]}
          >
            <InputGroup>
              <div mix={draft}>
                <span data-ready={busy ? 'false' : 'true'} mix={draftText}>
                  {queued?.user ?? 'No messages queued. Reset the conversation.'}
                </span>
              </div>
              <InputGroupAddon align="block-end" mix={addon}>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label="Add files"
                    type="button"
                    mix={inputGroupButtonVariants({ variant: 'outline', size: 'icon-sm' })}
                  >
                    <PlusIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent side="top" align="start" mix={menu}>
                    <DropdownMenuItem>
                      <PaperclipIcon />
                      Add Photos &amp; Files
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <ImageIcon />
                      Create Image
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <TelescopeIcon />
                      Deep Research
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <GlobeIcon />
                      Web Search
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <InputGroupButton
                  aria-label="Send"
                  type="submit"
                  variant="default"
                  size="icon-sm"
                  disabled={!nextTurn}
                  mix={sendButton}
                >
                  <ArrowUpIcon />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </form>
        </CardFooter>
      </Card>
    )
  }
})
