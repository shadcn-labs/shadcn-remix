import { css } from 'remix/ui'

export const theme = css({
  // Base colors
  '--background': '#ffffff',
  '--foreground': '#0a0a0a',
  '--card': '#ffffff',
  '--card-foreground': '#0a0a0a',
  '--popover': '#ffffff',
  '--popover-foreground': '#0a0a0a',

  // Primary
  '--primary': '#171717',
  '--primary-foreground': '#fafafa',

  // Secondary
  '--secondary': '#f5f5f5',
  '--secondary-foreground': '#171717',

  // Muted
  '--muted': '#f5f5f5',
  '--muted-foreground': '#737373',

  // Accent
  '--accent': '#f5f5f5',
  '--accent-foreground': '#171717',

  // Destructive
  '--destructive': '#ef4444',
  '--destructive-foreground': '#fafafa',

  // Border & input
  '--border': '#e5e5e5',
  '--input': '#e5e5e5',
  '--ring': '#0a0a0a',

  // Radius
  '--radius': '0.5rem',
  '--code': '#0f172a',
  '--code-foreground': '#f8fafc',
  '--brand': '#7c3aed',
  '--brand-foreground': '#ffffff',
  '--brand-soft': '#f5f3ff',


  // Sidebar
  '--sidebar-background': '#fafafa',
  '--sidebar-foreground': '#0a0a0a',
  '--sidebar-border': '#e5e5e5',

  // Chart colors
  '--chart-1': '#171717',
  '--chart-2': '#737373',
  '--chart-3': '#a3a3a3',
  '--chart-4': '#d4d4d4',
  '--chart-5': '#f5f5f5',

  '@media (prefers-color-scheme: dark)': {
    '--background': '#0a0a0a',
    '--foreground': '#fafafa',
    '--card': '#0a0a0a',
    '--card-foreground': '#fafafa',
    '--popover': '#0a0a0a',
    '--popover-foreground': '#fafafa',

    '--primary': '#fafafa',
    '--primary-foreground': '#171717',

    '--secondary': '#262626',
    '--secondary-foreground': '#fafafa',

    '--muted': '#262626',
    '--muted-foreground': '#a3a3a3',

    '--accent': '#262626',
    '--accent-foreground': '#fafafa',

    '--destructive': '#7f1d1d',
    '--destructive-foreground': '#fafafa',

    '--border': '#262626',
    '--input': '#262626',
    '--ring': '#d4d4d4',
    '--code': '#111827',
    '--code-foreground': '#f8fafc',
    '--brand': '#a78bfa',
    '--brand-foreground': '#171717',
    '--brand-soft': '#211a36',


    '--sidebar-background': '#0a0a0a',
    '--sidebar-foreground': '#fafafa',
    '--sidebar-border': '#262626',

    '--chart-1': '#fafafa',
    '--chart-2': '#a3a3a3',
    '--chart-3': '#737373',
    '--chart-4': '#404040',
    '--chart-5': '#262626',
  },
})

export const baseStyles = css({
  '& *, & *::before, & *::after': { boxSizing: 'border-box' },
  minHeight: '100%',
  margin: 0,
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  fontFamily:
    "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  WebkitFontSmoothing: 'antialiased',
  '& a': { color: 'inherit' },
  '& button, & input, & textarea, & select': { font: 'inherit' },
  '& button': { color: 'inherit' },
  '& ::selection': { backgroundColor: 'var(--brand-soft)' },
})

export const radius = {
  sm: 'calc(var(--radius) - 4px)',
  md: 'calc(var(--radius) - 2px)',
  lg: 'var(--radius)',
  xl: 'calc(var(--radius) + 4px)',
} as const
