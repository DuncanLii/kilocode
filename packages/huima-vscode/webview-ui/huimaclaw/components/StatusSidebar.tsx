// HuimaClaw status sidebar — instance info, bot presence, details

import { Show, createMemo } from "solid-js"
import { useClaw } from "../context/claw"
import { useHuimaClawLanguage } from "../context/language"

function dot(status: string | null | undefined): string {
  if (!status) return "huimaclaw-dot-offline"
  if (status === "running") return "huimaclaw-dot-online"
  if (status === "starting" || status === "restarting") return "huimaclaw-dot-warning"
  if (status === "destroying") return "huimaclaw-dot-error"
  return "huimaclaw-dot-offline"
}

function uptime(started: string | null | undefined): string {
  if (!started) return "\u2014"
  const ms = Date.now() - new Date(started).getTime()
  if (ms < 0) return "\u2014"
  const seconds = Math.floor(ms / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  if (days > 0) return `${days}d ${hours % 24}h`
  if (hours > 0) return `${hours}h ${minutes % 60}m`
  if (minutes > 0) return `${minutes}m`
  return `${seconds}s`
}

function capitalize(s: string | null | undefined, fallback: string): string {
  if (!s) return fallback
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export function StatusSidebar() {
  const claw = useClaw()
  const { t } = useHuimaClawLanguage()
  const status = createMemo(() => claw.status())

  return (
    <div class="huimaclaw-sidebar">
      <h3 class="huimaclaw-sidebar-title">{t("huimaClaw.sidebar.title")}</h3>

      <Show when={status()}>
        <div class="huimaclaw-sidebar-section">
          <div class="huimaclaw-sidebar-label">{t("huimaClaw.sidebar.instance")}</div>
          <div class="huimaclaw-sidebar-row">
            <span class={`huimaclaw-dot ${dot(status()!.status)}`} />
            <span>
              {capitalize(status()!.status, t("huimaClaw.sidebar.unknown"))}
              <Show when={status()!.status === "running"}>
                <span class="huimaclaw-sidebar-muted"> {uptime(status()!.lastStartedAt)}</span>
              </Show>
            </span>
          </div>
        </div>

        <div class="huimaclaw-sidebar-section">
          <div class="huimaclaw-sidebar-label">{t("huimaClaw.sidebar.bot")}</div>
          <div class="huimaclaw-sidebar-row">
            <span class={`huimaclaw-dot ${claw.online() ? "huimaclaw-dot-online" : "huimaclaw-dot-offline"}`} />
            <span>{claw.online() ? t("huimaClaw.chat.online") : t("huimaClaw.chat.offline")}</span>
          </div>
        </div>

        <div class="huimaclaw-sidebar-section">
          <div class="huimaclaw-sidebar-label">{t("huimaClaw.sidebar.details")}</div>
          <div class="huimaclaw-sidebar-detail">
            <span class="huimaclaw-sidebar-muted">{t("huimaClaw.sidebar.region")}</span>
            <span>{status()!.flyRegion?.toUpperCase() ?? "\u2014"}</span>
          </div>
          <div class="huimaclaw-sidebar-detail">
            <span class="huimaclaw-sidebar-muted">{t("huimaClaw.sidebar.version")}</span>
            <span>{status()!.openclawVersion ?? "\u2014"}</span>
          </div>
          <Show
            when={
              status()!.channelCount !== null &&
              status()!.channelCount !== undefined &&
              (status()!.channelCount ?? 0) >= 1
            }
          >
            <div class="huimaclaw-sidebar-detail">
              <span class="huimaclaw-sidebar-muted">{t("huimaClaw.sidebar.channels")}</span>
              <span>{status()!.channelCount}</span>
            </div>
          </Show>
        </div>
      </Show>

      <Show when={!status()}>
        <div class="huimaclaw-sidebar-section">
          <span class="huimaclaw-sidebar-muted">{t("huimaClaw.sidebar.noData")}</span>
        </div>
      </Show>
    </div>
  )
}
