package ai.huimacode.client.session

import ai.huimacode.client.app.HuimaAppService
import ai.huimacode.client.app.HuimaSessionService
import ai.huimacode.client.app.Workspace
import com.intellij.openapi.components.Service
import com.intellij.openapi.components.service
import com.intellij.openapi.project.Project
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob

@Service(Service.Level.APP)
class SessionUiFactory(
    private val cs: CoroutineScope,
) {
    fun create(
        project: Project,
        workspace: Workspace,
        manager: SessionManager,
        id: String? = null,
        loading: Boolean = id == null,
    ): SessionUi = SessionUi(
        project = project,
        workspace = workspace,
        sessions = project.service<HuimaSessionService>(),
        app = service<HuimaAppService>(),
        cs = scope(),
        id = id,
        loading = loading,
        open = manager::openSession,
    )

    private fun scope(): CoroutineScope {
        val parent = cs.coroutineContext[Job]
        return CoroutineScope(cs.coroutineContext + SupervisorJob(parent))
    }
}
