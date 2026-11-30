import { clientEntry, css, type Handle } from 'remix/component'

export interface TocItem {
  id: string
  title: string
  /** 2 for `h2`, 3 for `h3`. */
  depth: number
}

const listStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  padding: '1rem',
  paddingTop: 0,
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
})

const headingStyles = css({
  position: 'sticky',
  top: 0,
  height: '1.5rem',
  backgroundColor: 'var(--background)',
  fontSize: '0.75rem',
  lineHeight: 'calc(1 / 0.75)',
  color: 'var(--muted-foreground)',
})

const linkStyles = css({
  fontSize: '0.8rem',
  color: 'var(--muted-foreground)',
  transitionProperty: 'color',
  transitionDuration: '150ms',
  '&:hover': { color: 'var(--foreground)' },
  '&[data-active="true"]': { color: 'var(--foreground)', fontWeight: 500 },
  '&[data-depth="3"]': { paddingLeft: '1rem' },
  '&[data-depth="4"]': { paddingLeft: '1.5rem' },
})

/** "On This Page", highlighting the heading nearest the top of the viewport. */
export const DocsToc = clientEntry(import.meta.url, function DocsToc(handle: Handle<{ toc: TocItem[] }>) {
  let active: string | undefined

  handle.queueTask(() => {
    let observer = new IntersectionObserver(
      (entries) => {
        for (let entry of entries) {
          if (entry.isIntersecting && entry.target.id !== active) {
            active = entry.target.id
            void handle.update()
          }
        }
      },
      { rootMargin: '0% 0% -80% 0%' },
    )
    for (let { id } of handle.props.toc) {
      let heading = document.querySelector(`#${CSS.escape(id)}`)
      if (heading) observer.observe(heading)
    }
    handle.signal.addEventListener('abort', () => observer.disconnect())
  })

  return () => (
    <div mix={listStyles}>
      <p mix={headingStyles}>On This Page</p>
      {handle.props.toc.map((item) => (
        <a
          href={`#${item.id}`}
          data-active={String(item.id === active)}
          data-depth={item.depth}
          data-sound="tick"
          mix={linkStyles}
        >
          {item.title}
        </a>
      ))}
    </div>
  )
})
