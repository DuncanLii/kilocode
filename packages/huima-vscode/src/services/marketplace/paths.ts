import * as path from "path"
import * as os from "os"

/**
 * Global config dir: ~/.config/huima/ (XDG_CONFIG_HOME/huima)
 * This matches where the CLI reads global config from.
 */
function globalConfigDir(): string {
  const xdg = process.env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config")
  return path.join(xdg, "huima")
}

export class MarketplacePaths {
  /** Project-scope config file: <workspace>/.huima/huima.json */
  configPath(scope: "project" | "global", workspace?: string): string {
    if (scope === "project") return path.join(workspace!, ".huima", "huima.json")
    return path.join(globalConfigDir(), "huima.json")
  }

  /** Skill install directory (where the marketplace installer writes to). */
  skillsDir(scope: "project" | "global", workspace?: string): string {
    if (scope === "project") return path.join(workspace!, ".huima", "skills")
    return path.join(os.homedir(), ".huima", "skills")
  }
}
