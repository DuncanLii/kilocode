package ai.huimacode.client

import ai.huimacode.client.actions.NewSessionAction
import ai.huimacode.client.app.HuimaWorkspaceService
import ai.huimacode.client.app.Workspace
import ai.huimacode.client.session.SessionSidePanelManager
import ai.huimacode.log.HuimaLog
import com.intellij.openapi.actionSystem.ActionManager
import com.intellij.openapi.components.service
import com.intellij.openapi.project.DumbAware
import com.intellij.openapi.project.Project
import com.intellij.openapi.wm.ToolWindow
import com.intellij.openapi.wm.ToolWindowFactory
import com.intellij.ui.content.ContentFactory
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/**
 * Creates the Huima Code tool window and delegates session content management.
 *
 * Resolves the project directory through the backend (handles split-mode
 * where `project.basePath` is a synthetic frontend path) before creating
 * the workspace. The tool window shows a loading state until resolution
 * completes.
 */
class HuimaToolWindowFactory : ToolWindowFactory, DumbAware {

    companion object {
        private val LOG = HuimaLog.create(HuimaToolWindowFactory::class.java)
    }

    override fun createToolWindowContent(project: Project, toolWindow: ToolWindow) {
        try {
            val workspaces = service<HuimaWorkspaceService>()
            val cs = CoroutineScope(SupervisorJob())
            val hint = project.basePath ?: ""

            cs.launch {
                val dir = workspaces.resolveProjectDirectory(hint)
                val workspace = workspaces.workspace(dir)
                withContext(Dispatchers.Main) {
                    setup(project, toolWindow, workspace)
                }
            }
        } catch (e: Exception) {
            LOG.error("Failed to create Huima tool window content", e)
        }
    }

    private fun setup(
        project: Project,
        toolWindow: ToolWindow,
        workspace: Workspace,
    ) {
        try {
            val manager = SessionSidePanelManager(project, workspace)
            val content = ContentFactory.getInstance().createContent(manager.component, "", false)
            content.setDisposer(manager)
            toolWindow.contentManager.addContent(content)
            toolWindow.contentManager.setSelectedContent(content)
            manager.newSession()

            ActionManager.getInstance().getAction("Huima.Settings")?.let { settings ->
                toolWindow.setTitleActions(listOf(NewSessionAction(), settings))
            }
        } catch (e: Exception) {
            LOG.error("Failed to set up Huima tool window content", e)
        }
    }
}
