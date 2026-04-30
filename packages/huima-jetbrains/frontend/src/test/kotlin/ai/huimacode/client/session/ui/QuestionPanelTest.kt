package ai.huimacode.client.session.ui

import ai.huimacode.client.app.HuimaAppService
import ai.huimacode.client.app.HuimaSessionService
import ai.huimacode.client.app.HuimaWorkspaceService
import ai.huimacode.client.app.Workspace
import ai.huimacode.client.session.update.SessionController
import ai.huimacode.client.session.model.Question
import ai.huimacode.client.session.model.QuestionItem
import ai.huimacode.client.session.model.QuestionOption
import ai.huimacode.client.testing.FakeAppRpcApi
import ai.huimacode.client.testing.FakeSessionRpcApi
import ai.huimacode.client.testing.FakeWorkspaceRpcApi
import ai.huimacode.rpc.dto.HuimaAppStateDto
import ai.huimacode.rpc.dto.HuimaAppStatusDto
import ai.huimacode.rpc.dto.HuimaWorkspaceStateDto
import ai.huimacode.rpc.dto.HuimaWorkspaceStatusDto
import com.intellij.openapi.Disposable
import com.intellij.openapi.util.Disposer
import com.intellij.testFramework.fixtures.BasePlatformTestCase
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import javax.swing.JPanel

@Suppress("UnstableApiUsage")
class QuestionPanelTest : BasePlatformTestCase() {

    private lateinit var parent: Disposable
    private lateinit var scope: CoroutineScope
    private lateinit var rpc: FakeSessionRpcApi
    private lateinit var app: HuimaAppService
    private lateinit var workspaces: HuimaWorkspaceService
    private lateinit var workspace: Workspace
    private lateinit var controller: SessionController
    private lateinit var panel: QuestionPanel

    override fun setUp() {
        super.setUp()
        parent = Disposer.newDisposable("question-panel")
        scope = CoroutineScope(SupervisorJob())
        rpc = FakeSessionRpcApi()
        val sessions = HuimaSessionService(project, scope, rpc)
        val appRpc = FakeAppRpcApi().also { it.state.value = HuimaAppStateDto(HuimaAppStatusDto.READY) }
        val workspaceRpc = FakeWorkspaceRpcApi().also {
            it.state.value = HuimaWorkspaceStateDto(status = HuimaWorkspaceStatusDto.READY)
        }
        app = HuimaAppService(scope, appRpc)
        workspaces = HuimaWorkspaceService(scope, workspaceRpc)
        workspace = workspaces.workspace("/test")
        val root = JPanel()
        controller = SessionController(parent, "ses_test", sessions, workspace, app, scope, root)
        panel = QuestionPanel(controller)
    }

    override fun tearDown() {
        try {
            Disposer.dispose(parent)
            scope.cancel()
        } finally {
            super.tearDown()
        }
    }

    fun `test empty question hides panel and clears stale request id`() {
        panel.show(
            Question(
                id = "req_old",
                items = listOf(
                    QuestionItem(
                        question = "Pick one",
                        header = "Header",
                        options = listOf(QuestionOption("Yes", "desc")),
                        multiple = false,
                        custom = true,
                    )
                ),
            )
        )
        assertTrue(panel.isVisible)

        panel.show(Question(id = "req_new", items = emptyList()))

        assertFalse(panel.isVisible)
        assertEquals(0, panel.componentCount)
        assertTrue(rpc.questionReplies.isEmpty())
        assertTrue(rpc.questionRejects.isEmpty())
    }
}
