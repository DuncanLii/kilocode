// HuimaClaw root component

import { Switch, Match } from "solid-js"
import { ThemeProvider } from "@huimacode/huima-ui/theme"
import { MarkedProvider } from "@huimacode/huima-ui/context/marked"
import { Button } from "@huimacode/huima-ui/button"
import { Spinner } from "@huimacode/huima-ui/spinner"
import { Toast } from "@huimacode/huima-ui/toast"
import { ClawProvider, useClaw } from "./context/claw"
import { HuimaClawLanguageProvider, useHuimaClawLanguage } from "./context/language"
import { ChatPanel } from "./components/ChatPanel"
import { StatusSidebar } from "./components/StatusSidebar"
import { SetupView } from "./components/SetupView"
import { UpgradeView } from "./components/UpgradeView"

function Content() {
  const claw = useClaw()
  const { t } = useHuimaClawLanguage()

  return (
    <div class="huimaclaw-root">
      <Switch>
        <Match when={claw.phase() === "loading"}>
          <div class="huimaclaw-center">
            <div class="huimaclaw-loading">
              <Spinner />
              <span>{t("huimaClaw.loading")}</span>
            </div>
          </div>
        </Match>
        <Match when={claw.phase() === "noInstance"}>
          <SetupView />
        </Match>
        <Match when={claw.phase() === "needsUpgrade"}>
          <UpgradeView />
        </Match>
        <Match when={claw.phase() === "error"}>
          <div class="huimaclaw-center">
            <div class="huimaclaw-error-view">
              <span class="huimaclaw-error-text">{claw.error()}</span>
              <Button variant="primary" onClick={() => claw.retry()}>
                {t("huimaClaw.error.retry")}
              </Button>
            </div>
          </div>
        </Match>
        <Match when={claw.phase() === "ready"}>
          <div class="huimaclaw-layout">
            <ChatPanel />
            <StatusSidebar />
          </div>
        </Match>
      </Switch>
      <Toast.Region />
    </div>
  )
}

export function HuimaClawApp() {
  return (
    <ThemeProvider defaultTheme="huima-vscode">
      <ClawProvider>
        <LanguageBridge>
          <MarkedProvider>
            <Content />
          </MarkedProvider>
        </LanguageBridge>
      </ClawProvider>
    </ThemeProvider>
  )
}

/** Bridges the claw context locale into the language provider. Must be below ClawProvider. */
function LanguageBridge(props: { children: any }) {
  const claw = useClaw()
  return <HuimaClawLanguageProvider locale={claw.locale}>{props.children}</HuimaClawLanguageProvider>
}
