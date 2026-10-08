import { routes } from '../../routes.ts'
import type { NavLink, SiteNav } from '../../ui/site/constants.ts'
import { componentDocs } from './components/content/index.ts'

/** Navigation shared by the header, mobile nav, command menu and docs sidebar. */
export const siteNav: SiteNav = {
  main: [
    { title: 'Docs', href: routes.docs.index.href() },
    { title: 'Components', href: routes.docs.components.index.href() },
  ],
  sections: [
    { title: 'Introduction', href: routes.docs.index.href() },
    { title: 'Installation', href: routes.docs.installation.href() },
    { title: 'Theming', href: routes.docs.theming.href() },
    { title: 'Components', href: routes.docs.components.index.href() },
  ],
  components: componentDocs.map((doc) => ({
    title: doc.title,
    href: routes.docs.components.show.href({ slug: doc.slug }),
  })),
}

/** Every docs page in reading order (prev/next buttons follow it). */
const docsOrder: NavLink[] = [...siteNav.sections, ...siteNav.components]

export interface DocsNeighbours {
  previous?: NavLink
  next?: NavLink
}

export function docsNeighbours(href: string): DocsNeighbours {
  let index = docsOrder.findIndex((link) => link.href === href)
  if (index === -1) return {}
  return { previous: docsOrder[index - 1], next: docsOrder[index + 1] }
}

const GITHUB_REPO_API = 'https://api.github.com/repos/shadcn-labs/shadcn-remix'
const STARS_TTL_MS = 60 * 60 * 1000

let stars: number | undefined
let starsCheckedAt = 0

/**
 * The repository's star count for the header, or `undefined` until GitHub has answered once.
 * Never blocks a render: a stale value triggers one background refresh per hour.
 */
export function githubStars(): number | undefined {
  if (Date.now() - starsCheckedAt > STARS_TTL_MS) {
    starsCheckedAt = Date.now()
    fetch(GITHUB_REPO_API, {
      headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      signal: AbortSignal.timeout(5000),
    })
      .then((response) => (response.ok ? response.json() : undefined))
      .then((json: { stargazers_count?: number } | undefined) => {
        if (typeof json?.stargazers_count === 'number') stars = json.stargazers_count
      })
      .catch(() => {})
  }
  return stars
}
