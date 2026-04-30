import { lazy } from "@/util/lazy"
import { createIndexingRoutes } from "@huimacode/huima-indexing/server"

export const IndexingRoutes = lazy(() =>
  createIndexingRoutes({
    current: async () => {
      const mod = await import("@/huimacode/indexing")
      return mod.HuimaIndexing.current()
    },
  }),
)
