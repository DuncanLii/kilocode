/**
 * HuimaClaw webview types.
 *
 * Mirrors the extension host types for use in the SolidJS webview.
 * All data arrives via postMessage — no direct network access.
 *
 * SYNC: These types are mirrored from src/huimaclaw/types.ts — keep both in sync.
 */

export type ClawStatus = {
  status: "provisioned" | "starting" | "restarting" | "running" | "stopped" | "destroying" | null
  sandboxId?: string
  flyRegion?: string
  machineSize?: { cpus: number; memory_mb: number }
  openclawVersion?: string | null
  lastStartedAt?: string | null
  lastStoppedAt?: string | null
  channelCount?: number
  secretCount?: number
}

export type ChatMessage = {
  id: string
  text: string
  user: string
  created: string
  bot: boolean
}

export type HuimaClawState =
  | { phase: "loading"; locale: string }
  | { phase: "noInstance"; locale: string }
  | { phase: "needsUpgrade"; locale: string }
  | { phase: "error"; locale: string; error: string }
  | {
      phase: "ready"
      locale: string
      status: ClawStatus | null
      connected: boolean
      online: boolean
      messages: ChatMessage[]
    }

// Messages: Extension Host -> Webview
export type HuimaClawOutMessage =
  | { type: "huimaclaw.state"; state: HuimaClawState }
  | { type: "huimaclaw.message"; message: ChatMessage }
  | { type: "huimaclaw.messageUpdated"; message: ChatMessage }
  | { type: "huimaclaw.presence"; online: boolean }
  | { type: "huimaclaw.status"; data: ClawStatus | null }
  | { type: "huimaclaw.locale"; locale: string }
  | { type: "huimaclaw.error"; error: string }
