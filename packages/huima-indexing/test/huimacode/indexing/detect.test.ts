import { describe, expect, test } from "bun:test"
import { mkdtemp } from "node:fs/promises"
import { tmpdir } from "node:os"
import { hasIndexingPlugin, isIndexingPlugin, normalizePluginName } from "../../../src/detect"

describe("indexing plugin detection", () => {
  test("bundles detect module for browser targets", async () => {
    const dir = await mkdtemp(`${tmpdir()}/huima-indexing-detect-`)
    const result = await Bun.build({
      entrypoints: [new URL("../../../src/detect.ts", import.meta.url).pathname],
      minify: true,
      outdir: dir,
      target: "browser",
    })

    expect(result.success).toBe(true)
  })

  test("normalizes supported plugin forms", () => {
    expect(normalizePluginName("huima-indexing")).toBe("huima-indexing")
    expect(normalizePluginName("huima-indexing@1.2.3")).toBe("huima-indexing")
    expect(normalizePluginName("@huimacode/huima-indexing")).toBe("@huimacode/huima-indexing")
    expect(normalizePluginName("@huimacode/huima-indexing@1.2.3")).toBe("@huimacode/huima-indexing")
    expect(normalizePluginName("../../packages/huima-indexing")).toBe("@huimacode/huima-indexing")
    expect(normalizePluginName("file:///tmp/.opencode/plugin/huima-indexing.js")).toBe("huima-indexing")
    expect(normalizePluginName("file:///tmp/node_modules/@huimacode/huima-indexing/index.js")).toBe(
      "@huimacode/huima-indexing",
    )
    expect(normalizePluginName("file:///tmp/repo/packages/huima-indexing/src/index.ts")).toBe("@huimacode/huima-indexing")
  })

  test("detects supported indexing plugin specifiers", () => {
    const values = [
      "huima-indexing",
      "huima-indexing@1.2.3",
      "@huimacode/huima-indexing",
      "@huimacode/huima-indexing@1.2.3",
      "../../packages/huima-indexing",
      "file:///tmp/.opencode/plugin/huima-indexing.js",
      "file:///tmp/node_modules/@huimacode/huima-indexing/index.js",
      "file:///tmp/repo/packages/huima-indexing/src/index.ts",
    ]

    for (const value of values) {
      expect(isIndexingPlugin(value)).toBe(true)
    }
  })

  test("ignores unrelated plugin specifiers", () => {
    expect(isIndexingPlugin("@huimacode/huima-gateway")).toBe(false)
    expect(isIndexingPlugin("file:///tmp/.opencode/plugin/index.js")).toBe(false)
    expect(hasIndexingPlugin(["@huimacode/huima-gateway", "foo@1.0.0"])).toBe(false)
  })

  test("detects indexing plugin in merged plugin lists", () => {
    expect(
      hasIndexingPlugin(["@huimacode/huima-gateway", "file:///tmp/node_modules/@huimacode/huima-indexing/index.js"]),
    ).toBe(true)
  })
})
