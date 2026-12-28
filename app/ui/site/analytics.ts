declare global {
  interface Window {
    /** Vercel Web Analytics queue; only defined on Vercel (see `app/actions/document.tsx`). */
    va?: (event: 'pageview', properties: { path: string }) => void
  }
}

/**
 * Reports page views to Vercel Web Analytics. Its automatic tracking patches `history.pushState`, but
 * Remix navigates with the Navigation API, so page views are reported from there instead.
 */
export function installAnalytics() {
  let path = location.pathname
  window.va?.('pageview', { path })

  window.navigation?.addEventListener('navigatesuccess', () => {
    if (location.pathname === path) return
    path = location.pathname
    window.va?.('pageview', { path })
  })
}
