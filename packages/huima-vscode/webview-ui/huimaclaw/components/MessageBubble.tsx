// Individual chat message bubble

import { Show, createMemo } from "solid-js"
import { Markdown } from "@huimacode/huima-ui/markdown"
import { TextShimmer } from "@huimacode/huima-ui/text-shimmer"
import type { ChatMessage } from "../lib/types"
import { useHuimaClawLanguage } from "../context/language"

function formatTime(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
}

export function MessageBubble(props: { message: ChatMessage }) {
  const { t } = useHuimaClawLanguage()
  const empty = createMemo(() => !props.message.text || !props.message.text.trim())

  return (
    <div class={`huimaclaw-msg ${props.message.bot ? "huimaclaw-msg-bot" : "huimaclaw-msg-user"}`}>
      <div class="huimaclaw-msg-header">
        <span class="huimaclaw-msg-author">
          {props.message.bot ? t("huimaClaw.message.bot") : t("huimaClaw.message.you")}
        </span>
        <span class="huimaclaw-msg-time">{formatTime(props.message.created)}</span>
      </div>
      <div class="huimaclaw-msg-body">
        <Show when={!empty()} fallback={<TextShimmer text={t("huimaClaw.message.thinking")} />}>
          <Show when={props.message.bot} fallback={<span>{props.message.text}</span>}>
            <Markdown text={props.message.text} />
          </Show>
        </Show>
      </div>
    </div>
  )
}
