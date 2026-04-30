export * from "./client.js"
export * from "./server.js"

import { createHuimaClient } from "./client.js"
import { createHuimaServer } from "./server.js"
import type { ServerOptions } from "./server.js"

export * as data from "./data.js"

export async function createHuima(options?: ServerOptions) {
  const server = await createHuimaServer({
    ...options,
  })

  const client = createHuimaClient({
    baseUrl: server.url,
  })

  return {
    client,
    server,
  }
}
