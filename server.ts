import * as http from 'node:http'

import { createRequestListener } from 'remix/node-fetch-server'

import { router } from './app/router.ts'

const port = process.env.PORT ? Number.parseInt(process.env.PORT, 10) : 44_100
const hmrProxyPort = process.env.HMR_PROXY_PORT ? Number.parseInt(process.env.HMR_PROXY_PORT, 10) : null
const isHmr = process.env.REMIX_NODE_HMR === '1'

const server = http.createServer(createRequestListener(router.fetch, { trustProxy: isHmr }))

server.listen(port, () => {
  if (isHmr) void emitHmrServerReady()

  console.log(`Server listening on http://localhost:${hmrProxyPort ?? port}`)
})

async function emitHmrServerReady() {
  // Only loadable inside the `remix/node-hmr` child process, so it cannot be static.
  let nodeHmr = await import('remix/node-hmr/runtime')
  nodeHmr.emitServerReady()
}

let shuttingDown = false

function shutdown() {
  if (shuttingDown) {
    return
  }

  shuttingDown = true
  server.close(() => process.exit(0))
  server.closeAllConnections()
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
