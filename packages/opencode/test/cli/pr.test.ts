// huimacode_change - new file
import { expect, test } from "bun:test"
import { cliCommand } from "../../src/cli/cmd/pr"

test("cliCommand uses the current script when argv[1] is a file path", () => {
  const result = cliCommand({
    execPath: "/usr/bin/node",
    argv: ["/usr/bin/node", "/tmp/huima.js", "pr", "1"],
    exists: (file) => file === "/tmp/huima.js",
  })

  expect(result).toEqual(["/usr/bin/node", "/tmp/huima.js"])
})

test("cliCommand falls back to execPath when argv[1] is a subcommand", () => {
  const result = cliCommand({
    execPath: "/usr/local/bin/huima",
    argv: ["/usr/local/bin/huima", "pr", "1"],
    exists: () => false,
  })

  expect(result).toEqual(["/usr/local/bin/huima"])
})

test("cliCommand ignores subcommand token even when it exists on disk", () => {
  const result = cliCommand({
    execPath: "/usr/local/bin/huima",
    argv: ["/usr/local/bin/huima", "pr", "1"],
    exists: (file) => file === "pr",
  })

  expect(result).toEqual(["/usr/local/bin/huima"])
})

test("cliCommand falls back to execPath when argv[1] is missing", () => {
  const result = cliCommand({
    execPath: "/usr/local/bin/huima",
    argv: ["/usr/local/bin/huima"],
    exists: () => false,
  })

  expect(result).toEqual(["/usr/local/bin/huima"])
})

test("cliCommand falls back to execPath for bun virtual script paths", () => {
  const unix = cliCommand({
    execPath: "/tmp/huima",
    argv: ["/tmp/huima", "/$bunfs/root/src/index.js", "pr", "1"],
    exists: () => true,
  })

  const win = cliCommand({
    execPath: "C:/tmp/huima.exe",
    argv: ["C:/tmp/huima.exe", "B:/~BUN/root/src/index.js", "pr", "1"],
    exists: () => true,
  })

  expect(unix).toEqual(["/tmp/huima"])
  expect(win).toEqual(["C:/tmp/huima.exe"])
})
