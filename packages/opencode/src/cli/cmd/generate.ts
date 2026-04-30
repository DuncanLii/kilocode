import { Server } from "../../server/server"
import type { CommandModule } from "yargs"

export const GenerateCommand = {
  command: "generate",
  handler: async () => {
    const specs = await Server.openapi()
    // huimacode_change start
    specs.info.title = "huima"
    specs.info.description = "huima api"
    // huimacode_change end
    for (const item of Object.values(specs.paths)) {
      for (const method of ["get", "post", "put", "delete", "patch"] as const) {
        const operation = item[method]
        if (!operation?.operationId) continue
        // @ts-expect-error
        operation["x-codeSamples"] = [
          // huimacode_change start
          {
            lang: "js",
            source: [
              `import { createHuimaClient } from "@huimacode/sdk`,
              ``,
              `const client = createHuimaClient()`,
              `await client.${operation.operationId}({`,
              `  ...`,
              `})`,
            ].join("\n"),
          },
          // huimacode_change end,
        ]
      }
    }
    const raw = JSON.stringify(specs, null, 2)
      // huimacode_change start - replace upstream product name in all descriptions
      .replaceAll("OpenCode", "Huima")
      .replaceAll("opencode.local", "huima.local")
      .replaceAll("opencode serve", "huima serve")
      .replaceAll("https://opencode.ai/", "https://huima.ai/")
    // huimacode_change end

    // Format through prettier so output is byte-identical to committed file
    // regardless of whether ./script/format.ts runs afterward.
    const prettier = await import("prettier")
    const babel = await import("prettier/plugins/babel")
    const estree = await import("prettier/plugins/estree")
    const format = prettier.format ?? prettier.default?.format
    const json = await format(raw, {
      parser: "json",
      plugins: [babel.default ?? babel, estree.default ?? estree],
      printWidth: 120,
    })

    // Wait for stdout to finish writing before process.exit() is called
    await new Promise<void>((resolve, reject) => {
      process.stdout.write(json, (err) => {
        if (err) reject(err)
        else resolve()
      })
    })
  },
} satisfies CommandModule
