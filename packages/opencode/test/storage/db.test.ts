import { describe, expect, test } from "bun:test"
import path from "path"
import { Flag } from "../../src/flag/flag" // huimacode_change
import { Global } from "../../src/global"
import { InstallationChannel } from "../../src/installation/version"
import { Database } from "../../src/storage"

describe("Database.Path", () => {
  test("returns database path for the current channel", () => {
    // huimacode_change start — test preload sets HUIMA_DB=:memory:
    if (Flag.HUIMA_DB) {
      const expected =
        Flag.HUIMA_DB === ":memory:" || path.isAbsolute(Flag.HUIMA_DB)
          ? Flag.HUIMA_DB
          : path.join(Global.Path.data, Flag.HUIMA_DB)
      expect(Database.Path).toBe(expected)
      return
    }
    // huimacode_change end
    const expected = ["latest", "beta"].includes(InstallationChannel)
      ? path.join(Global.Path.data, "huima.db")
      : path.join(Global.Path.data, `opencode-${InstallationChannel.replace(/[^a-zA-Z0-9._-]/g, "-")}.db`)
    expect(Database.getChannelPath()).toBe(expected)
  })
})
