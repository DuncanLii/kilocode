import type { HuimaClient } from "@huimacode/sdk/v2/client"

export async function hasGit(client: HuimaClient, directory: string): Promise<boolean> {
  return client.project
    .current({ directory })
    .then((r) => r.data?.vcs === "git")
    .catch(() => false)
}
