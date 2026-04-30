// HuimaClaw chat panel — message list + input

import { createSignal, createEffect, For, Show, createMemo, onMount } from "solid-js"
import { Button } from "@huimacode/huima-ui/button"
import { useClaw } from "../context/claw"
import { useHuimaClawLanguage } from "../context/language"
import { MessageBubble } from "./MessageBubble"

export function ChatPanel() {
  const claw = useClaw()
  const { t } = useHuimaClawLanguage()
  const [text, setText] = createSignal("")
  let list!: HTMLDivElement
  let input!: HTMLTextAreaElement

  const disabled = createMemo(() => {
    const s = claw.status()
    return !s || s.status !== "running" || !claw.connected()
  })

  const placeholder = createMemo(() => {
    if (!claw.connected()) return t("huimaClaw.chat.connecting")
    const s = claw.status()
    if (!s || s.status !== "running") return t("huimaClaw.chat.notRunning")
    return t("huimaClaw.chat.placeholder")
  })

  // Auto-scroll to bottom when messages change
  createEffect(() => {
    claw.messages()
    if (list) {
      requestAnimationFrame(() => {
        list.scrollTop = list.scrollHeight
      })
    }
  })

  // Focus input on mount
  onMount(() => {
    if (input && !disabled()) input.focus()
  })

  const submit = () => {
    const val = text().trim()
    if (!val || disabled()) return
    claw.send(val)
    setText("")
    if (input) {
      input.style.height = "auto"
    }
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  const onInput = (e: InputEvent) => {
    const target = e.target as HTMLTextAreaElement
    setText(target.value)
    // Auto-resize
    target.style.height = "auto"
    target.style.height = Math.min(target.scrollHeight, 120) + "px"
  }

  return (
    <div class="huimaclaw-chat">
      {/* Header */}
      <div class="huimaclaw-chat-header">
        <div class="huimaclaw-chat-header-left">
          <span class={`huimaclaw-dot ${claw.online() ? "huimaclaw-dot-online" : "huimaclaw-dot-offline"}`} />
          <span class="huimaclaw-chat-header-title">
            HuimaClaw {claw.online() ? t("huimaClaw.chat.online") : t("huimaClaw.chat.offline")}
          </span>
        </div>
      </div>

      {/* Messages */}
      <div class="huimaclaw-messages" ref={list} role="log" aria-live="polite">
        <Show when={claw.messages().length === 0 && claw.connected()}>
          <div class="huimaclaw-empty">{t("huimaClaw.chat.empty")}</div>
        </Show>
        <For each={claw.messages()}>{(msg) => <MessageBubble message={msg} />}</For>
      </div>

      {/* Input */}
      <div class="huimaclaw-input-wrap">
        <textarea
          ref={input}
          class="huimaclaw-input"
          placeholder={placeholder()}
          disabled={disabled()}
          value={text()}
          onInput={onInput}
          onKeyDown={onKeyDown}
          rows={1}
          aria-label={t("huimaClaw.chat.placeholder")}
        />
        <Button variant="primary" disabled={disabled() || !text().trim()} onClick={submit}>
          {t("huimaClaw.chat.send")}
        </Button>
      </div>
    </div>
  )
}
