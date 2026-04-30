// HuimaClaw upgrade view — shown when instance needs upgrade for chat

import { Button } from "@huimacode/huima-ui/button"
import { Card, CardTitle, CardDescription, CardActions } from "@huimacode/huima-ui/card"
import { useClaw } from "../context/claw"
import { useHuimaClawLanguage } from "../context/language"

export function UpgradeView() {
  const claw = useClaw()
  const { t } = useHuimaClawLanguage()

  return (
    <div class="huimaclaw-center">
      <Card class="huimaclaw-card">
        <CardTitle icon={false}>{t("huimaClaw.upgrade.title")}</CardTitle>
        <CardDescription>
          <p class="huimaclaw-card-text">{t("huimaClaw.upgrade.description1")}</p>
          <p class="huimaclaw-card-text">
            {t("huimaClaw.upgrade.description2.before")}
            <strong>{t("huimaClaw.upgrade.description2.bold")}</strong>
            {t("huimaClaw.upgrade.description2.after")}
          </p>
        </CardDescription>
        <CardActions>
          <div />
          <Button variant="primary" onClick={() => claw.openExternal("https://app.huima.ai/claw")}>
            {t("huimaClaw.upgrade.openDashboard")}
          </Button>
        </CardActions>
      </Card>
    </div>
  )
}
