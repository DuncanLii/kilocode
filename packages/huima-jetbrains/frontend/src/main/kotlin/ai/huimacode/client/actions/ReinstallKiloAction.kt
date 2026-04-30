package ai.huimacode.client.actions

import ai.huimacode.client.app.HuimaAppService
import ai.huimacode.rpc.dto.HuimaAppStatusDto
import com.intellij.openapi.actionSystem.AnAction
import com.intellij.openapi.actionSystem.AnActionEvent
import com.intellij.openapi.components.service
import com.intellij.openapi.project.DumbAware

class ReinstallHuimaAction : AnAction(), DumbAware {
    override fun actionPerformed(e: AnActionEvent) {
        service<HuimaAppService>().reinstallAsync()
    }

    override fun update(e: AnActionEvent) {
        val status = service<HuimaAppService>().state.value.status
        e.presentation.isEnabled = status != HuimaAppStatusDto.CONNECTING && status != HuimaAppStatusDto.LOADING
    }
}
