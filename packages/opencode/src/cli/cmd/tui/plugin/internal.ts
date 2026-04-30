import HomeFooter from "../feature-plugins/home/footer"
import HomeTips from "../feature-plugins/home/tips"
// huimacode_change start
import HomeNews from "@/huimacode/plugins/home-news"
import HomeOnboarding from "@/huimacode/plugins/home-onboarding"
import HuimaHomeFooter from "@/huimacode/plugins/home-footer"
import HuimaSidebarFooter from "@/huimacode/plugins/sidebar-footer"
import HuimaSidebarPr from "@/huimacode/plugins/sidebar-pr"
import HuimaSidebarUsage from "@/huimacode/plugins/sidebar-usage"
// huimacode_change end
import SidebarContext from "../feature-plugins/sidebar/context"
import SidebarMcp from "../feature-plugins/sidebar/mcp"
import SidebarLsp from "../feature-plugins/sidebar/lsp"
import SidebarTodo from "../feature-plugins/sidebar/todo"
import SidebarFiles from "../feature-plugins/sidebar/files"
import SidebarFooter from "../feature-plugins/sidebar/footer"
import PluginManager from "../feature-plugins/system/plugins"
import type { TuiPlugin, TuiPluginModule } from "@huimacode/plugin/tui"

export type InternalTuiPlugin = TuiPluginModule & {
  id: string
  tui: TuiPlugin
}

export const INTERNAL_TUI_PLUGINS: InternalTuiPlugin[] = [
  HomeNews, // huimacode_change
  HomeOnboarding, // huimacode_change
  HuimaHomeFooter, // huimacode_change
  HuimaSidebarFooter, // huimacode_change
  HuimaSidebarPr, // huimacode_change
  HuimaSidebarUsage, // huimacode_change
  HomeFooter,
  HomeTips,
  SidebarContext,
  SidebarMcp,
  SidebarLsp,
  SidebarTodo,
  SidebarFiles,
  SidebarFooter,
  PluginManager,
]
