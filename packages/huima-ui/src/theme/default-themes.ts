import type { DesktopTheme } from "@opencode-ai/ui/theme/types"
import { DEFAULT_THEMES as UPSTREAM_THEMES } from "@opencode-ai/ui/theme/default-themes"
import huimaJson from "./themes/huima.json"
import huimaVscodeJson from "./themes/huima-vscode.json"

// Re-export all upstream theme constants
export {
  oc2Theme,
  tokyonightTheme,
  draculaTheme,
  monokaiTheme,
  solarizedTheme,
  nordTheme,
  catppuccinTheme,
  ayuTheme,
  oneDarkProTheme,
  shadesOfPurpleTheme,
  nightowlTheme,
  vesperTheme,
  carbonfoxTheme,
  gruvboxTheme,
  auraTheme,
} from "@opencode-ai/ui/theme/default-themes"

export const huimaTheme = huimaJson as DesktopTheme
export const huimaVscodeTheme = huimaVscodeJson as DesktopTheme

export const HUIMA_THEMES: Record<string, DesktopTheme> = {
  huima: huimaTheme,
  "huima-vscode": huimaVscodeTheme,
}

// Override DEFAULT_THEMES: Huima themes first, then upstream
export const DEFAULT_THEMES: Record<string, DesktopTheme> = {
  ...HUIMA_THEMES,
  ...UPSTREAM_THEMES,
}
