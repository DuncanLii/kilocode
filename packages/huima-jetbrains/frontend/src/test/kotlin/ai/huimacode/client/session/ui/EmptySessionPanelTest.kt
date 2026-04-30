package ai.huimacode.client.session.ui

import ai.huimacode.client.app.HuimaAppService
import ai.huimacode.client.app.HuimaSessionService
import ai.huimacode.client.app.HuimaWorkspaceService
import ai.huimacode.client.app.Workspace
import ai.huimacode.client.session.update.SessionController
import ai.huimacode.client.testing.FakeAppRpcApi
import ai.huimacode.client.testing.FakeSessionRpcApi
import ai.huimacode.client.testing.FakeWorkspaceRpcApi
import ai.huimacode.rpc.dto.HuimaAppStateDto
import ai.huimacode.rpc.dto.HuimaAppStatusDto
import ai.huimacode.rpc.dto.HuimaWorkspaceStateDto
import ai.huimacode.rpc.dto.HuimaWorkspaceStatusDto
import ai.huimacode.rpc.dto.SessionDto
import ai.huimacode.rpc.dto.SessionTimeDto
import com.intellij.testFramework.fixtures.BasePlatformTestCase
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import java.awt.BorderLayout
import javax.swing.JPanel

@Suppress("UnstableApiUsage")
class EmptySessionPanelTest : BasePlatformTestCase() {
    private lateinit var scope: CoroutineScope
    private lateinit var app: HuimaAppService
    private lateinit var workspace: Workspace
    private lateinit var controller: SessionController
    private val opened = mutableListOf<String>()

    override fun setUp() {
        super.setUp()
        scope = CoroutineScope(SupervisorJob())
        app = HuimaAppService(scope, FakeAppRpcApi().also {
            it.state.value = HuimaAppStateDto(HuimaAppStatusDto.READY)
        })
        val workspaces = HuimaWorkspaceService(scope, FakeWorkspaceRpcApi().also {
            it.state.value = HuimaWorkspaceStateDto(HuimaWorkspaceStatusDto.READY)
        })
        workspace = workspaces.workspace("/test")
        controller = SessionController(
            parent = testRootDisposable,
            id = null,
            sessions = HuimaSessionService(project, scope, FakeSessionRpcApi()),
            workspace = workspace,
            app = app,
            cs = scope,
            open = { opened.add(it.id) },
        )
    }

    override fun tearDown() {
        try {
            scope.cancel()
        } finally {
            super.tearDown()
        }
    }

    fun `test content is initialized immediately`() {
        val panel = panel()

        assertTrue(panel.initialized())
        assertFalse(panel.loadingVisible())
    }

    fun `test recent section remains visible when empty`() {
        val panel = panel()

        assertTrue(panel.recentVisible())
        assertEquals(0, panel.recentCount())
    }

    fun `test empty state has visible preferred height`() {
        val panel = panel()

        assertTrue(panel.preferredSize.height > 0)
    }

    fun `test content has fixed preferred width`() {
        val panel = panel()

        assertEquals(com.intellij.util.ui.JBUI.scale(EmptySessionPanel.MAX_WIDTH), panel.contentPreferredSize().width)
        assertTrue(panel.contentPreferredSize().height > 0)
    }

    fun `test recent sessions are capped at five`() {
        val panel = panel((1..7).map { session("ses_$it") })

        assertTrue(panel.recentVisible())
        assertEquals(5, panel.recentCount())
    }

    fun `test explanation uses markdown view`() {
        val panel = panel()

        assertEquals(
            "Huima Code is an AI coding assistant. Ask it to build features, fix bugs, or explain your codebase.",
            panel.explanationMarkdown(),
        )
    }

    fun `test selecting recent session does not open it`() {
        val panel = panel(listOf(session("ses_1"), session("ses_2")))

        panel.selectRecent(1)

        assertEquals(1, panel.selectedRecent())
        assertEquals(emptyList<String>(), opened)
    }

    fun `test clicking recent session delegates to controller`() {
        val panel = panel(listOf(session("ses_1"), session("ses_2")))

        panel.clickRecent(1)

        assertEquals(listOf("ses_2"), opened)
    }

    fun `test renderer aligns title center and time east`() {
        val cell = panel().rendererComponent(session("ses_1")) as JPanel
        val layout = cell.layout as BorderLayout

        assertNotNull(layout.getLayoutComponent(BorderLayout.CENTER))
        assertNotNull(layout.getLayoutComponent(BorderLayout.EAST))
    }

    fun `test hover uses selection colors`() {
        val panel = panel()
        val session = session("ses_1")
        val selected = panel.rendererComponent(session, selected = true) as JPanel
        val hovered = panel.rendererComponent(session, hover = true) as JPanel

        assertTrue(selected.isOpaque)
        assertTrue(hovered.isOpaque)
        assertEquals(selected.background, hovered.background)
    }

    fun `test timestamp normalization handles seconds and milliseconds`() {
        val panel = panel()

        assertEquals(1_700_000_000_000L, panel.normalize(1_700_000_000.0))
        assertEquals(1_700_000_000_000L, panel.normalize(1_700_000_000_000.0))
    }

    fun `test timestamp renders coarse relative text`() {
        val panel = panel()
        val now = 1_700_000_000_000L

        assertEquals("Moments ago", panel.text(session("ses_1", now - 30_000), now))
        assertEquals("2 min ago", panel.text(session("ses_1", now - 120_000), now))
        assertEquals("3h ago", panel.text(session("ses_1", now - 10_800_000), now))
        assertEquals("4d ago", panel.text(session("ses_1", now - 345_600_000), now))
    }

    private fun panel(recents: List<SessionDto> = emptyList()) =
        EmptySessionPanel(testRootDisposable, controller, recents)

    private fun session(id: String, updated: Long = 2_000L) = SessionDto(
        id = id,
        projectID = "prj",
        directory = "/repo/$id",
        title = "Title $id",
        version = "1",
        time = SessionTimeDto(created = 1.0, updated = updated.toDouble()),
    )
}
