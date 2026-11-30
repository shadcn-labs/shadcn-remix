// Vercel Function entry (Node.js runtime, fetch web handler).
//
// The app runs from TypeScript source, exactly like `pnpm start`: registering `remix/node-tsx` here
// is the programmatic equivalent of `node --import remix/node-tsx`. The router is imported after
// the loader is registered, so it must be a dynamic import.
import 'remix/node-tsx'

const { router } = await import('../apps/web/app/router.ts')

export default {
  fetch(request) {
    return router.fetch(request)
  },
}
