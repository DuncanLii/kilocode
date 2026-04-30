import { createMemo, Match, Switch, type JSX } from "solid-js"
import { SplitBorder } from "@tui/component/border"
import { useTheme } from "@tui/context/theme"
import { parseHuimaErrorCode, huimaErrorTitle, huimaErrorDescription } from "@/huimacode/huima-errors"
import type { AssistantMessage } from "@huimacode/sdk/v2"

interface HuimaErrorBlockProps {
  error: NonNullable<AssistantMessage["error"]>
  fallback: JSX.Element
}

export function HuimaErrorBlock(props: HuimaErrorBlockProps) {
  const { theme } = useTheme()

  const huimaErrorCode = createMemo(() => {
    return parseHuimaErrorCode(props.error)
  })

  const title = createMemo(() => {
    const code = huimaErrorCode()
    return code ? huimaErrorTitle(code) : undefined
  })

  const description = createMemo(() => {
    const code = huimaErrorCode()
    return code ? huimaErrorDescription(code) : undefined
  })

  return (
    <Switch fallback={props.fallback}>
      <Match when={huimaErrorCode()}>
        <box
          border={["left"]}
          paddingTop={1}
          paddingBottom={1}
          paddingLeft={2}
          marginTop={1}
          backgroundColor={theme.backgroundPanel}
          customBorderChars={SplitBorder.customBorderChars}
          borderColor={theme.primary}
        >
          <text fg={theme.text}>{title()}</text>
          <text fg={theme.textMuted}>{description()}</text>
          <text fg={theme.primary}>{"Run /connect or `huima auth login` to connect to Huima Gateway"}</text>
        </box>
      </Match>
    </Switch>
  )
}
