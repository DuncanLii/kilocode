/**
 * Legacy Huima CLI migration module
 *
 * Migrates authentication from the legacy Huima Code VS Code extension CLI
 * config path (~/.huimacode/cli/config.json) to the new auth.json format.
 */
import fs from "fs/promises"
import os from "os"
import path from "path"

export const LEGACY_CONFIG_PATH = path.join(os.homedir(), ".huimacode", "cli", "config.json")

interface LegacyProvider {
  id: string
  provider: string
  huimacodeToken?: string
  huimacodeModel?: string
  huimacodeOrganizationId?: string
}

interface LegacyConfig {
  providers?: LegacyProvider[]
}

interface LegacyHuimaAuth {
  token: string
  organizationId?: string
}

// Auth info types matching opencode's Auth module
type ApiAuth = { type: "api"; key: string }
type OAuthAuth = { type: "oauth"; access: string; refresh: string; expires: number; accountId?: string }
type AuthInfo = ApiAuth | OAuthAuth

/**
 * Extract huima auth from legacy config
 */
function extractHuimaAuth(config: LegacyConfig): LegacyHuimaAuth | undefined {
  if (!config.providers) return undefined

  const provider = config.providers.find((p) => p.provider === "huimacode")
  if (!provider?.huimacodeToken) return undefined

  return {
    token: provider.huimacodeToken,
    organizationId: provider.huimacodeOrganizationId,
  }
}

/**
 * Migrate Huima authentication from legacy CLI config path.
 *
 * Checks ~/.huimacode/cli/config.json for existing huima credentials
 * and migrates them to the new auth.json format.
 *
 * @param hasHuimaAuth - Callback to check if huima auth already exists
 * @param saveHuimaAuth - Callback to save the migrated auth
 * @returns true if migration was performed, false otherwise
 */
export async function migrateLegacyHuimaAuth(
  hasHuimaAuth: () => Promise<boolean>,
  saveHuimaAuth: (auth: AuthInfo) => Promise<void>,
): Promise<boolean> {
  // Skip if huima auth already configured
  if (await hasHuimaAuth()) return false

  // Check if legacy config exists and parse it
  const content = await fs.readFile(LEGACY_CONFIG_PATH, "utf-8").catch(() => null)
  if (!content) return false

  let config: LegacyConfig | null = null
  try {
    config = JSON.parse(content) as LegacyConfig
  } catch {
    return false
  }

  // Extract huima auth from legacy config
  const legacy = extractHuimaAuth(config)
  if (!legacy) return false

  // Migrate to new format
  // Use OAuth format if organization ID present, otherwise API format
  if (legacy.organizationId) {
    await saveHuimaAuth({
      type: "oauth",
      access: legacy.token,
      refresh: "",
      expires: 0,
      accountId: legacy.organizationId,
    })
  } else {
    await saveHuimaAuth({
      type: "api",
      key: legacy.token,
    })
  }

  return true
}
