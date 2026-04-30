package ai.huimacode.client.session

import ai.huimacode.client.app.HuimaAppService
import ai.huimacode.client.app.HuimaSessionService
import ai.huimacode.client.app.HuimaWorkspaceService
import ai.huimacode.client.app.Workspace
import ai.huimacode.client.session.model.Permission
import ai.huimacode.client.session.model.PermissionMeta
import ai.huimacode.client.session.model.Question
import ai.huimacode.client.session.model.QuestionItem
import ai.huimacode.client.session.model.QuestionOption
import ai.huimacode.client.session.model.SessionState
import ai.huimacode.client.session.ui.ConnectionPanel
import ai.huimacode.client.session.ui.EmptySessionPanel
import ai.huimacode.client.session.ui.PermissionPanel
import ai.huimacode.client.session.ui.PromptPanel
import ai.huimacode.client.session.ui.QuestionPanel
import ai.huimacode.client.session.ui.SessionMessageListPanel
import ai.huimacode.client.session.ui.SessionRootPanel
import ai.huimacode.client.session.update.SessionController
import ai.huimacode.client.session.update.SessionControllerEvent
import ai.huimacode.client.testing.FakeAppRpcApi
import ai.huimacode.client.testing.FakeSessionRpcApi
import ai.huimacode.client.testing.FakeWorkspaceRpcApi
import ai.huimacode.rpc.dto.HuimaAppStateDto
import ai.huimacode.rpc.dto.HuimaAppStatusDto
import ai.huimacode.rpc.dto.HuimaWorkspaceStateDto
import ai.huimacode.rpc.dto.HuimaWorkspaceStatusDto
import ai.huimacode.rpc.dto.MessageDto
import ai.huimacode.rpc.dto.MessageTimeDto
import ai.huimacode.rpc.dto.MessageWithPartsDto
import ai.huimacode.rpc.dto.SessionDto
import ai.huimacode.rpc.dto.SessionTimeDto
import com.intellij.testFramework.fixtures.BasePlatformTestCase
import com.intellij.ui.components.JBScrollPane
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.delay
import kotlinx.coroutines.runBlocking
import javax.swing.JLayeredPane

@Suppress("UnstableApiUsage")
class SessionUiLayoutTest : BasePlatformTestCase() {

    private lateinit var scope: CoroutineScope
    private lateinit var sessions: HuimaSessionService
    private lateinit var app: HuimaAppService
    private lateinit var workspaces: HuimaWorkspaceService
    private lateinit var rpc: FakeSessionRpcApi
    private lateinit var workspace: Workspace
    private lateinit var ui: SessionUi

    override fun setUp() {
        super.setUp()
        scope = CoroutineScope(SupervisorJob())

        rpc = FakeSessionRpcApi()
        val appRpc = FakeAppRpcApi().also {
            it.state.value = HuimaAppStateDto(HuimaAppStatusDto.READY)
        }
        val workspaceRpc = FakeWorkspaceRpcApi().also {
            it.state.value = HuimaWorkspaceStateDto(status = HuimaWorkspaceStatusDto.READY)
        }

        sessions = HuimaSessionService(project, scope, rpc)
        app = HuimaAppService(scope, appRpc)
        workspaces = HuimaWorkspaceService(scope, workspaceRpc)
        workspace = workspaces.workspace("/test")

        ui = SessionUi(project, workspace, sessions, app, scope, displayMs = 0).apply {
            setSize(800, 600)
        }
        layout()
    }

    override fun tearDown() {
        try {
            scope.cancel()
        } finally {
            super.tearDown()
        }
    }

    fun `test root contains content and overlay layers`() {
        val root = find<SessionRootPanel>(ui)

        assertEquals(2, root.componentCount)
        assertSame(root.content, root.components.first { it === root.content })
        assertSame(root.overlay, root.components.first { it === root.overlay })
        assertEquals(JLayeredPane.DEFAULT_LAYER, root.getLayer(root.content))
        assertEquals(JLayeredPane.PALETTE_LAYER, root.getLayer(root.overlay))
    }

    fun `test connection panel is docked between permission and prompt`() {
        val root = find<SessionRootPanel>(ui)
        val question = find<QuestionPanel>(ui)
        val permission = find<PermissionPanel>(ui)
        val connection = find<ConnectionPanel>(ui)
        val prompt = find<PromptPanel>(ui)
        val stack = prompt.parent

        assertSame(root.content, stack.parent)
        assertSame(stack, connection.parent)
        assertEquals(0, root.overlay.componentCount)
        assertEquals(listOf(question, permission, connection, prompt), stack.components.toList())
    }

    fun `test connection panel uses stack width and sits above prompt`() {
        val connection = find<ConnectionPanel>(ui)
        val prompt = find<PromptPanel>(ui)
        val stack = prompt.parent

        showConnection()
        layout()

        assertTrue(connection.isVisible)
        assertEquals(0, connection.x)
        assertEquals(stack.width, connection.width)
        assertEquals(prompt.width, connection.width)
        assertTrue(connection.y + connection.height <= prompt.y)
    }

    fun `test connection panel moves after visible question panel`() {
        val connection = find<ConnectionPanel>(ui)
        val question = find<QuestionPanel>(ui)
        val prompt = find<PromptPanel>(ui)

        showConnection()
        layout()
        assertFalse(question.isVisible)
        val top = connection.y

        controller().model.setState(questionStateChanged())
        layout()

        assertTrue(question.isVisible)
        assertTrue(question.y < connection.y)
        assertTrue(top < connection.y)
        assertTrue(connection.y + connection.height <= prompt.y)
    }

    fun `test connection panel moves after visible permission panel`() {
        val connection = find<ConnectionPanel>(ui)
        val permission = find<PermissionPanel>(ui)
        val prompt = find<PromptPanel>(ui)

        showConnection()
        layout()
        assertFalse(permission.isVisible)
        val top = connection.y

        controller().model.setState(permissionStateChanged())
        layout()

        assertTrue(permission.isVisible)
        assertTrue(permission.y < connection.y)
        assertTrue(top < connection.y)
        assertTrue(connection.y + connection.height <= prompt.y)
    }

    fun `test empty and message bodies share the same scroll pane`() {
        settle()
        val scroll = find<JBScrollPane>(ui)
        val empty = find<EmptySessionPanel>(ui)

        assertSame(empty, scroll.viewport.view)

        com.intellij.openapi.application.ApplicationManager.getApplication().invokeAndWait {
            controller().prompt("hello")
        }
        layout()

        assertSame(scroll, find<SessionMessageListPanel>(ui).parent.parent)
        assertSame(find<SessionMessageListPanel>(ui), scroll.viewport.view)
    }

    fun `test new session starts with loading body`() {
        ui = SessionUi(project, workspace, sessions, app, scope, displayMs = 1_000).apply {
            setSize(800, 600)
        }

        assertFalse(find<JBScrollPane>(ui).viewport.view is EmptySessionPanel)
    }

    fun `test action-created new session starts blank`() {
        ui = SessionUi(project, workspace, sessions, app, scope, displayMs = 1_000, loading = false).apply {
            setSize(800, 600)
        }

        assertFalse(find<JBScrollPane>(ui).viewport.view is EmptySessionPanel)
        assertFalse(find<JBScrollPane>(ui).viewport.view is SessionMessageListPanel)
    }

    fun `test clicking recent session calls opener`() {
        val opened = mutableListOf<String>()
        rpc.recent.add(session("ses_1"))
        ui = SessionUi(project, workspace, sessions, app, scope, displayMs = 0, open = { opened.add(it.id) }).apply {
            setSize(800, 600)
        }

        settle()
        layout()
        find<EmptySessionPanel>(ui).clickRecent(0)

        assertEquals(listOf("ses_1"), opened)
    }

    fun `test existing session id loads history and shows message body`() {
        rpc.history.add(MessageWithPartsDto(message("msg1"), emptyList()))

        ui = SessionUi(project, workspace, sessions, app, scope, id = "ses_test", displayMs = 0).apply {
            setSize(800, 600)
        }
        settle()

        assertSame(find<SessionMessageListPanel>(ui), find<JBScrollPane>(ui).viewport.view)
    }

    fun `test new session keeps loading body before recents delay`() {
        rpc.recentGate = kotlinx.coroutines.CompletableDeferred()
        ui = SessionUi(project, workspace, sessions, app, scope, displayMs = 1_000).apply {
            setSize(800, 600)
        }

        settleShort(100)

        assertFalse(find<JBScrollPane>(ui).viewport.view is EmptySessionPanel)
    }

    fun `test slow recents switch to loading body only after progress event`() {
        rpc.recentGate = kotlinx.coroutines.CompletableDeferred()
        rpc.recent.add(session("ses_1"))
        ui = SessionUi(project, workspace, sessions, app, scope, displayMs = 50).apply {
            setSize(800, 600)
        }

        settleShort(20)
        assertFalse(find<JBScrollPane>(ui).viewport.view is EmptySessionPanel)

        settleShort(80)
        assertFalse(find<JBScrollPane>(ui).viewport.view is EmptySessionPanel)

        rpc.recentGate!!.complete(Unit)
        settle()

        val panel = find<EmptySessionPanel>(ui)
        assertSame(panel, find<JBScrollPane>(ui).viewport.view)
        assertEquals(1, panel.recentCount())
    }

    private fun layout() {
        ui.doLayout()
        val root = find<SessionRootPanel>(ui)
        root.doLayout()
        root.content.doLayout()
        find<PromptPanel>(ui).parent.doLayout()
    }

    private fun settle() = runBlocking {
        repeat(5) {
            delay(100)
            com.intellij.util.ui.UIUtil.dispatchAllInvocationEvents()
        }
    }

    private fun settleShort(ms: Long) = runBlocking {
        delay(ms)
        com.intellij.util.ui.UIUtil.dispatchAllInvocationEvents()
    }

    private fun showConnection() {
        find<ConnectionPanel>(ui).onEvent(SessionControllerEvent.ConnectionChanged.ShowConnecting)
    }

    private inline fun <reified T> find(root: java.awt.Container): T {
        return find(root, T::class.java) ?: error("missing ${T::class.java.simpleName}")
    }

    private fun <T> find(root: java.awt.Container, cls: Class<T>): T? {
        if (cls.isInstance(root)) return cls.cast(root)
        for (child in root.components) {
            if (cls.isInstance(child)) return cls.cast(child)
            if (child is java.awt.Container) {
                val item = find(child, cls)
                if (item != null) return item
            }
        }
        return null
    }

    private fun controller(): SessionController {
        val field = SessionUi::class.java.getDeclaredField("controller")
        field.isAccessible = true
        return field.get(ui) as SessionController
    }

    private fun questionStateChanged() = SessionState.AwaitingQuestion(
        Question(
            id = "q1",
            items = listOf(
                QuestionItem(
                    question = "Proceed?",
                    header = "Confirm",
                    options = listOf(QuestionOption("Yes", "Continue")),
                    multiple = false,
                    custom = true,
                )
            ),
        )
    )

    private fun permissionStateChanged() = SessionState.AwaitingPermission(
        Permission(
            id = "p1",
            sessionId = "ses",
            name = "edit",
            patterns = listOf("*.kt"),
            always = emptyList(),
            meta = PermissionMeta(raw = emptyMap()),
        )
    )

    private fun session(id: String) = SessionDto(
        id = id,
        projectID = "prj",
        directory = "/test",
        title = "Recent $id",
        version = "1",
        time = SessionTimeDto(created = 1.0, updated = 2.0),
    )

    private fun message(id: String) = MessageDto(
        id = id,
        sessionID = "ses_test",
        role = "user",
        time = MessageTimeDto(created = 0.0),
    )
}
