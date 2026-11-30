import { routes } from '../../routes.ts'
import { GITHUB, type NavLink, type SiteNav } from '../../ui/site/constants.ts'
import { componentDocs } from './components/content/index.ts'

const componentsIndexLink: NavLink = { title: 'Components', href: routes.docs.components.index.href() }

/** Navigation shared by the header, mobile nav, command menu and docs sidebar. */
export const siteNav: SiteNav = {
  main: [
    { title: 'Docs', href: routes.docs.index.href() },
    { title: 'Components', href: routes.docs.components.index.href() },
    { title: 'Sponsors', href: routes.sponsors.href() },
  ],
  /** The sidebar's "Sections", in shadcn-cssinjs order. */
  sections: [
    { title: 'Introduction', href: routes.docs.index.href() },
    componentsIndexLink,
    { title: 'Installation', href: routes.docs.installation.href() },
    { title: 'Theming', href: routes.docs.theming.href() },
    { title: 'Registry', href: routes.docs.registry.href() },
    { title: 'MCP', href: routes.docs.mcp.href() },
    { title: 'Changelog', href: routes.docs.changelog.href() },
    { title: 'llms.txt', href: routes.llms.href() },
  ],
  components: componentDocs.map((doc) => ({
    title: doc.title,
    href: routes.docs.components.show.href({ slug: doc.slug }),
  })),
}

const componentsHref = componentsIndexLink.href

/**
 * Every docs page in reading order (prev/next buttons, sitemap, llms-full.txt): the guides, then
 * the components index and each component. `llms.txt` is a sidebar link, not a docs page.
 */
export const docsOrder: NavLink[] = [
  ...siteNav.sections.filter((link) => link.href.startsWith('/docs') && link.href !== componentsHref),
  componentsIndexLink,
  ...siteNav.components,
]

export interface DocsNeighbours {
  previous?: NavLink
  next?: NavLink
}

export function docsNeighbours(href: string): DocsNeighbours {
  let index = docsOrder.findIndex((link) => link.href === href)
  if (index === -1) return {}
  return { previous: docsOrder[index - 1], next: docsOrder[index + 1] }
}

const GITHUB_REPO_API = `https://api.github.com/repos/${GITHUB.org}/${GITHUB.repo}`
const GITHUB_HEADERS = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }
const STARS_TTL_MS = 60 * 60 * 1000
const STARGAZERS_TTL_MS = 24 * 60 * 60 * 1000
/** GitHub pages of 100 stargazers fetched at most, like the shadcn-cssinjs sponsors page. */
const STARGAZER_PAGES = 5

let stars: number | undefined
let starsCheckedAt = 0

/**
 * The repository's star count for the header, or `undefined` until GitHub has answered once.
 * Never blocks a render: a stale value triggers one background refresh per hour.
 */
export function githubStars(): number | undefined {
  if (Date.now() - starsCheckedAt > STARS_TTL_MS) {
    starsCheckedAt = Date.now()
    void refreshStars()
  }
  return stars
}

async function refreshStars() {
  try {
    let response = await fetch(GITHUB_REPO_API, { headers: GITHUB_HEADERS, signal: AbortSignal.timeout(5000) })
    let json = response.ok ? ((await response.json()) as { stargazers_count?: number }) : undefined
    if (typeof json?.stargazers_count === 'number') stars = json.stargazers_count
  } catch {
    // Keep the last known count; the next stale read retries.
  }
}

export interface Stargazer {
  login: string
  avatar_url: string
}

let stargazers: Promise<Stargazer[]> | undefined
let stargazersCheckedAt = 0

/**
 * The repository's stargazers (without the author) for the sponsors page, cached for a day.
 * The first request waits for GitHub; later ones get the cached list while a stale one refreshes.
 */
export function githubStargazers(): Promise<Stargazer[]> {
  if (stargazers && Date.now() - stargazersCheckedAt <= STARGAZERS_TTL_MS) return stargazers
  stargazersCheckedAt = Date.now()
  let previous = stargazers
  stargazers = refreshStargazers(previous)
  return previous ?? stargazers
}

/** Fetches the stargazers, keeping `previous` when GitHub returns none. */
async function refreshStargazers(previous: Promise<Stargazer[]> | undefined): Promise<Stargazer[]> {
  let list = await fetchStargazers()
  // GitHub failed or rate-limited us: try again in an hour instead of a day.
  if (!list.length) stargazersCheckedAt = Date.now() - STARGAZERS_TTL_MS + STARS_TTL_MS
  return list.length || !previous ? list : previous
}

async function fetchStargazers(): Promise<Stargazer[]> {
  let list: Stargazer[] = []
  try {
    for (let page = 1; page <= STARGAZER_PAGES; page += 1) {
      let response = await fetch(`${GITHUB_REPO_API}/stargazers?per_page=100&page=${page}`, {
        headers: GITHUB_HEADERS,
        signal: AbortSignal.timeout(5000),
      })
      if (!response.ok) break
      let data = (await response.json()) as Stargazer[]
      list.push(...data)
      if (data.length < 100) break
    }
  } catch {
    // Network error or timeout: keep the pages fetched so far.
  }
  return list.filter((user) => user.login !== GITHUB.user)
}
