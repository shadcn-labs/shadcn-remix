export const SITE = {
  NAME: 'shadcn-remix',
  AUTHOR: 'Aniket Pawar',
} as const

export const GITHUB = {
  branch: 'main',
  org: 'shadcn-labs',
  repo: 'shadcn-remix',
  user: 'Aniket-508',
} as const

const githubUrl = `https://github.com/${GITHUB.org}/${GITHUB.repo}`

export const LINK = {
  DISCORD: 'https://discord.gg/N6G36KhYK4',
  GITHUB: githubUrl,
  GITHUB_EDIT: `${githubUrl}/edit/${GITHUB.branch}`,
  PORTFOLIO: 'https://aniketpawar.com',
  SHADCN_LABS: 'https://shadcn-labs.com',
  X_SHADCN_LABS: 'https://x.com/shadcnlabs',
  SHADCN_MCP_DOCS: 'https://ui.shadcn.com/docs/mcp',
  SHADCN_WEEKLY_LATEST_ISSUE: 'https://www.shadcnweekly.com/issue/latest',
  SPONSOR: `https://github.com/sponsors/${GITHUB.user}`,
} as const

export interface LabsNavLink {
  href: string
  name: string
  description?: string
}

export const LABS_LATEST: LabsNavLink = {
  description: 'Beautiful transitions, made simple',
  href: 'https://transition-kit.space',
  name: 'transition-kit',
}

export const LABS_NAV_SECTIONS: {
  id: 'registries' | 'templates' | 'ports' | 'skills'
  title: string
  items: LabsNavLink[]
}[] = [
  {
    id: 'registries',
    title: 'Registries',
    items: [
      { href: 'https://termcn.dev', name: 'termcn' },
      { href: 'https://framecn.dev', name: 'framecn' },
      { href: 'https://ogimagecn.com', name: 'ogimagecn' },
      { href: 'https://agentcn.run', name: 'agentcn' },
      { href: 'https://emailcn.run', name: 'emailcn' },
      { href: 'https://mcpcn.dev', name: 'mcpcn' },
      { href: 'https://pdfcn.dev', name: 'pdfcn' },
      { href: 'https://shadercn.run', name: 'shadercn' },
      { href: 'https://editorcn.vercel.app', name: 'editorcn' },
      { href: 'https://mdxcn.dev', name: 'mdxcn' },
      { href: 'https://snapcn.dev', name: 'snapcn' },
      { href: 'https://www.shadcn-form.com', name: 'form-builder' },
      { href: 'https://sensory-ui.com', name: 'sensory-ui' },
      { href: 'https://pinui.xyz', name: 'pin-ui' },
    ],
  },
  {
    id: 'templates',
    title: 'Templates',
    items: [{ href: 'https://startercn.vercel.app', name: 'startercn' }],
  },
  {
    id: 'ports',
    title: 'Ports',
    items: [{ href: 'https://shadcn-cssinjs.com', name: 'shadcn-cssinjs' }],
  },
  {
    id: 'skills',
    title: 'Skills',
    items: [
      {
        href: 'https://skills.sh/shadcn-labs/skills/launch-shadcn-registry',
        name: 'launch-shadcn-registry',
      },
      {
        href: 'https://skills.sh/shadcn-labs/skills/tailwind-to-stylex',
        name: 'tailwind-to-stylex',
      },
      {
        href: 'https://skills.sh/shadcn-labs/skills/mastra-file-agents',
        name: 'mastra-file-agents',
      },
    ],
  },
]

/** Appends `utm_source` like the other Shadcn Labs sites do for outbound links. */
export function withUtm(href: string): string {
  let url = new URL(href)
  url.searchParams.set('utm_source', 'shadcn-remix')
  return url.href
}

export type PackageManager = 'pnpm' | 'npm' | 'yarn' | 'bun'

export const PACKAGE_MANAGERS: PackageManager[] = ['pnpm', 'npm', 'yarn', 'bun']

export const PACKAGE_MANAGER_STORAGE_KEY = 'package-manager'

/** One link in the docs navigation (sidebar, mobile nav, command menu, prev/next). */
export interface NavLink {
  title: string
  href: string
}

/** Serializable navigation data shared by every page's chrome. */
export interface SiteNav {
  /** Header links (Docs, Components). */
  main: NavLink[]
  /** Top-level docs pages (Introduction, Installation, Theming, Components). */
  sections: NavLink[]
  /** One entry per documented component. */
  components: NavLink[]
}
