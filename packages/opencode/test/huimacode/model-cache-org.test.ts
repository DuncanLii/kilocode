// Regression test: OAuth accountId must flow into model fetch as huimacodeOrganizationId
// When a user logs in via OAuth and selects an enterprise organization, the model fetch
// should use the organization-specific endpoint, not the personal endpoint.

import { test, expect, mock } from "bun:test"
import path from "path"
import { Log } from "../../src/util"

Log.init({ print: false })

// Capture the options passed to fetchHuimaModels
let captured: any = undefined

mock.module("@huimacode/huima-gateway", () => ({
  fetchHuimaModels: async (options: any) => {
    captured = options
    return {
      "test-model": {
        id: "test-model",
        name: "Test Model",
        cost: { input: 0.001, output: 0.002 },
        limit: { context: 128000, output: 4096 },
      },
    }
  },
  HUIMA_OPENROUTER_BASE: "https://api.huima.ai/api/openrouter",
}))

// Mock default plugins to prevent actual installations during tests
const mockPlugin = () => ({})
mock.module("opencode-copilot-auth", () => ({ default: mockPlugin }))
mock.module("opencode-anthropic-auth", () => ({ default: mockPlugin }))
mock.module("@gitlab/opencode-gitlab-auth", () => ({ default: mockPlugin }))

import { tmpdir } from "../fixture/fixture"
import { Instance } from "../../src/project/instance"
import { Auth } from "../../src/auth"
import { ModelCache } from "../../src/provider/model-cache"

test("model fetch uses accountId from OAuth auth as huimacodeOrganizationId", async () => {
  await using tmp = await tmpdir({
    init: async (dir) => {
      await Bun.write(
        path.join(dir, "opencode.json"),
        JSON.stringify({
          $schema: "https://app.huima.ai/config.json",
        }),
      )
    },
  })
  await Instance.provide({
    directory: tmp.path,
    init: async () => {
      // Simulate an OAuth login where user selected an enterprise organization
      await Auth.set("huima", {
        type: "oauth",
        access: "test-oauth-token",
        refresh: "test-refresh-token",
        expires: Date.now() + 3600000,
        accountId: "org-enterprise-123",
      })
    },
    fn: async () => {
      // Reset captured and cache
      captured = undefined
      ModelCache.clear("huima")

      // Trigger model fetch through the cache
      await ModelCache.fetch("huima")

      // The fetchHuimaModels call should have received the organization ID
      expect(captured).toBeDefined()
      expect(captured.huimacodeToken).toBe("test-oauth-token")
      expect(captured.huimacodeOrganizationId).toBe("org-enterprise-123")
    },
  })
})

test("model fetch without OAuth accountId does not set huimacodeOrganizationId", async () => {
  await using tmp = await tmpdir({
    init: async (dir) => {
      await Bun.write(
        path.join(dir, "opencode.json"),
        JSON.stringify({
          $schema: "https://app.huima.ai/config.json",
        }),
      )
    },
  })
  await Instance.provide({
    directory: tmp.path,
    init: async () => {
      // Simulate an OAuth login for a personal account (no accountId)
      await Auth.set("huima", {
        type: "oauth",
        access: "test-personal-token",
        refresh: "test-refresh-token",
        expires: Date.now() + 3600000,
      })
    },
    fn: async () => {
      captured = undefined
      ModelCache.clear("huima")

      await ModelCache.fetch("huima")

      expect(captured).toBeDefined()
      expect(captured.huimacodeToken).toBe("test-personal-token")
      expect(captured.huimacodeOrganizationId).toBeUndefined()
    },
  })
})

test("ModelCache.clear removes cached entry so next fetch hits the network", async () => {
  await using tmp = await tmpdir({
    init: async (dir) => {
      await Bun.write(
        path.join(dir, "opencode.json"),
        JSON.stringify({
          $schema: "https://app.huima.ai/config.json",
        }),
      )
    },
  })
  await Instance.provide({
    directory: tmp.path,
    init: async () => {
      await Auth.set("huima", {
        type: "oauth",
        access: "token-clear-test",
        refresh: "refresh-clear",
        expires: Date.now() + 3600000,
        accountId: "org-clear",
      })
    },
    fn: async () => {
      // Populate cache
      captured = undefined
      ModelCache.clear("huima")
      await ModelCache.fetch("huima")
      expect(captured).toBeDefined()

      // Verify cache is populated — second fetch should NOT call fetchHuimaModels
      captured = undefined
      await ModelCache.fetch("huima")
      expect(captured).toBeUndefined()
      expect(ModelCache.get("huima")).toBeDefined()

      // Clear the cache
      ModelCache.clear("huima")

      // get() should return undefined after clear
      expect(ModelCache.get("huima")).toBeUndefined()

      // Next fetch should call fetchHuimaModels again
      captured = undefined
      await ModelCache.fetch("huima")
      expect(captured).toBeDefined()
    },
  })
})
