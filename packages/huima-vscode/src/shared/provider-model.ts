export const HUIMA_PROVIDER_ID = "huima"
export const HUIMA_AUTO = { providerID: HUIMA_PROVIDER_ID, modelID: "huima-auto/free" } as const
export const CUSTOM_PROVIDER_PACKAGE = "@ai-sdk/openai-compatible"
export const PROVIDER_ID_PATTERN = /^[a-z0-9][a-z0-9-_]*$/

export const PROVIDER_PRIORITY = [
  HUIMA_PROVIDER_ID,
  "anthropic",
  "github-copilot",
  "openai",
  "google",
  "openrouter",
  "vercel",
] as const

export function parseModelString(raw: string | undefined | null) {
  if (!raw) return null
  const slash = raw.indexOf("/")
  if (slash <= 0 || slash >= raw.length - 1) return null
  return { providerID: raw.slice(0, slash), modelID: raw.slice(slash + 1) }
}

export function providerOrderIndex(providerID: string, order = PROVIDER_PRIORITY) {
  const index = order.indexOf(providerID.toLowerCase() as (typeof PROVIDER_PRIORITY)[number])
  return index >= 0 ? index : order.length
}

export function createHuimaFallbackProvider() {
  return {
    id: HUIMA_PROVIDER_ID,
    name: "Huima Gateway",
    source: "custom" as const,
    env: ["HUIMA_API_KEY"],
    models: {},
  }
}
