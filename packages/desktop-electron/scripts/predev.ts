import { $ } from "bun"

await $`bun ./scripts/copy-icons.ts ${process.env.HUIMA_CHANNEL ?? "dev"}`

await $`cd ../opencode && bun script/build-node.ts`
