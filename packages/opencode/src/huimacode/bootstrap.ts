import { HuimaSessions } from "@/huima-sessions/huima-sessions"
import { Log } from "@/util"

const log = Log.create({ service: "huimacode-bootstrap" })

export namespace HuimacodeBootstrap {
  export async function init() {
    await HuimaSessions.init()
    void import("@/huimacode/indexing")
      .then((mod) => mod.HuimaIndexing.init())
      .catch((err) => log.warn("indexing bootstrap failed", { err }))
  }
}
