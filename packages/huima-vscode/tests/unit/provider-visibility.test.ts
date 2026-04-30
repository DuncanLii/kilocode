import { describe, expect, it } from "bun:test"

import {
  disabledProviderOptions,
  providersWithHuimaFallback,
  visibleConnectedIds,
} from "../../webview-ui/src/components/settings/provider-visibility"

describe("visibleConnectedIds", () => {
  it("hides Huima from the connected list when auth is missing", () => {
    const ids = visibleConnectedIds(["huima", "openrouter"], { openrouter: "api" })

    expect(ids).toEqual(["openrouter"])
  })

  it("keeps Huima in the connected list when auth exists", () => {
    const ids = visibleConnectedIds(["huima", "openrouter"], { huima: "oauth", openrouter: "api" })

    expect(ids).toEqual(["huima", "openrouter"])
  })

  it("leaves non-Huima providers untouched", () => {
    const ids = visibleConnectedIds(["anthropic"], {})

    expect(ids).toEqual(["anthropic"])
  })
})

describe("disabledProviderOptions", () => {
  it("includes Huima and excludes already disabled providers", () => {
    const options = disabledProviderOptions(
      {
        huima: { id: "huima", name: "Huima Gateway", env: [], models: {} },
        openai: { id: "openai", name: "OpenAI", env: [], models: {} },
        anthropic: { id: "anthropic", name: "Anthropic", env: [], models: {} },
      },
      ["openai"],
    )

    expect(options).toEqual([
      { value: "anthropic", label: "Anthropic" },
      { value: "huima", label: "Huima Gateway" },
    ])
  })

  it("sorts options by provider name", () => {
    const options = disabledProviderOptions(
      {
        zed: { id: "zed", name: "Zed", env: [], models: {} },
        alpha: { id: "alpha", name: "Alpha", env: [], models: {} },
      },
      [],
    )

    expect(options).toEqual([
      { value: "alpha", label: "Alpha" },
      { value: "zed", label: "Zed" },
    ])
  })
})

describe("providersWithHuimaFallback", () => {
  it("adds Huima when backend providers omit it", () => {
    const providers = providersWithHuimaFallback({
      anthropic: { id: "anthropic", name: "Anthropic", env: [], models: {} },
    })

    expect(providers.huima?.name).toBe("Huima Gateway")
    expect(providers.anthropic?.name).toBe("Anthropic")
  })

  it("keeps the backend Huima provider when present", () => {
    const providers = providersWithHuimaFallback({
      huima: { id: "huima", name: "Custom Huima Name", env: [], models: {} },
    })

    expect(providers.huima?.name).toBe("Custom Huima Name")
  })
})
