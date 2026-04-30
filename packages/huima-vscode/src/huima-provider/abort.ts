import type { HuimaClient } from "@huimacode/sdk/v2/client"

export async function abortSession(input: { client: HuimaClient; sessionID: string; dir: string }) {
  await input.client.session.abort({ sessionID: input.sessionID, directory: input.dir }, { throwOnError: true })
}
