// HuimaClaw setup view — shown when no instance is provisioned

import { Button } from "@huimacode/huima-ui/button"
import { Card, CardTitle, CardDescription, CardActions } from "@huimacode/huima-ui/card"
import { useClaw } from "../context/claw"
import { useHuimaClawLanguage } from "../context/language"

export function SetupView() {
  const claw = useClaw()
  const { t } = useHuimaClawLanguage()

  return (
    <div class="huimaclaw-center">
      <Card class="huimaclaw-card">
        <CardTitle icon={false}>{t("huimaClaw.setup.title")}</CardTitle>
        <CardDescription>
          <h3 class="huimaclaw-card-subtitle">{t("huimaClaw.setup.subtitle")}</h3>
          <p class="huimaclaw-card-text">{t("huimaClaw.setup.description1")}</p>
          <p class="huimaclaw-card-text">{t("huimaClaw.setup.description2")}</p>
        </CardDescription>
        <CardActions>
          <Button variant="ghost" onClick={() => claw.openExternal("https://huima.ai/huimaclaw")}>
            {t("huimaClaw.setup.learnMore")}
          </Button>
          <Button variant="primary" onClick={() => claw.openExternal("https://app.huima.ai/claw")}>
            {t("huimaClaw.setup.tryHuimaClaw")}
          </Button>
        </CardActions>
      </Card>
    </div>
  )
}
