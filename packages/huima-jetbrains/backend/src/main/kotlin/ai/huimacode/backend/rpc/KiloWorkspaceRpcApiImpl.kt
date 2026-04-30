@file:Suppress("UnstableApiUsage")

package ai.huimacode.backend.rpc

import ai.huimacode.backend.app.HuimaAppState
import ai.huimacode.backend.app.HuimaBackendAppService
import ai.huimacode.backend.app.LoadError
import ai.huimacode.backend.workspace.AgentData
import ai.huimacode.backend.workspace.AgentInfo
import ai.huimacode.backend.workspace.CommandInfo
import ai.huimacode.backend.workspace.HuimaBackendWorkspaceManager
import ai.huimacode.backend.workspace.HuimaWorkspaceLoadProgress
import ai.huimacode.backend.workspace.HuimaWorkspaceState
import ai.huimacode.backend.workspace.ModelInfo
import ai.huimacode.backend.workspace.ProviderData
import ai.huimacode.backend.workspace.ProviderInfo
import ai.huimacode.backend.workspace.SkillInfo
import ai.huimacode.rpc.HuimaWorkspaceRpcApi
import ai.huimacode.rpc.dto.AgentDto
import ai.huimacode.rpc.dto.AgentsDto
import ai.huimacode.rpc.dto.CommandDto
import ai.huimacode.rpc.dto.HuimaWorkspaceLoadProgressDto
import ai.huimacode.rpc.dto.HuimaWorkspaceStateDto
import ai.huimacode.rpc.dto.HuimaWorkspaceStatusDto
import ai.huimacode.rpc.dto.LoadErrorDto
import ai.huimacode.rpc.dto.ModelDto
import ai.huimacode.rpc.dto.ProviderDto
import ai.huimacode.rpc.dto.ProvidersDto
import ai.huimacode.rpc.dto.SkillDto
import com.intellij.openapi.components.service
import com.intellij.openapi.project.ProjectManager
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.flatMapLatest
import kotlinx.coroutines.flow.flowOf
import kotlinx.coroutines.flow.map

/**
 * Backend implementation of [HuimaWorkspaceRpcApi].
 *
 * Routes through the [HuimaBackendWorkspaceManager] to get a workspace
 * for the given directory. No [ProjectManager] dependency — any
 * directory (including worktrees) can get a workspace.
 */
class HuimaWorkspaceRpcApiImpl : HuimaWorkspaceRpcApi {

    private val app: HuimaBackendAppService get() = service()

    private val manager: HuimaBackendWorkspaceManager
        get() = app.workspaces

    override suspend fun resolveProjectDirectory(hint: String): String {
        // In monolith mode, find the open project whose basePath matches the hint.
        // In split mode, the backend's project.basePath is the real directory.
        val projects = ProjectManager.getInstance().openProjects
        val match = projects.firstOrNull { !it.isDefault }
        return match?.basePath ?: hint
    }

    /**
     * Emits workspace state for [directory]. Waits for the app to
     * reach [HuimaAppState.Ready] before creating the workspace —
     * until then, emits [HuimaWorkspaceStatusDto.PENDING].
     *
     * When the app leaves Ready (e.g. during restart/reconnect),
     * the flow falls back to PENDING again and re-subscribes to
     * the new workspace once Ready returns.
     */
    @OptIn(ExperimentalCoroutinesApi::class)
    override suspend fun state(directory: String): Flow<HuimaWorkspaceStateDto> =
        app.appState.flatMapLatest { state ->
            if (state is HuimaAppState.Ready) {
                manager.get(directory).state.map(::dto)
            } else {
                flowOf(HuimaWorkspaceStateDto(HuimaWorkspaceStatusDto.PENDING))
            }
        }.distinctUntilChanged()

    override suspend fun reload(directory: String) {
        if (app.appState.value !is HuimaAppState.Ready) return
        manager.get(directory).reload()
    }

    // ------ mapping: domain model → DTO ------

    private fun dto(state: HuimaWorkspaceState): HuimaWorkspaceStateDto =
        when (state) {
            HuimaWorkspaceState.Pending -> HuimaWorkspaceStateDto(HuimaWorkspaceStatusDto.PENDING)
            is HuimaWorkspaceState.Loading -> HuimaWorkspaceStateDto(
                status = HuimaWorkspaceStatusDto.LOADING,
                progress = progress(state.progress),
            )
            is HuimaWorkspaceState.Ready -> HuimaWorkspaceStateDto(
                status = HuimaWorkspaceStatusDto.READY,
                providers = providers(state.providers),
                agents = agents(state.agents),
                commands = state.commands.map(::command),
                skills = state.skills.map(::skill),
            )
            is HuimaWorkspaceState.Error -> HuimaWorkspaceStateDto(
                status = HuimaWorkspaceStatusDto.ERROR,
                error = state.message,
                errors = state.errors.map(::error),
            )
        }

    private fun error(e: LoadError) = LoadErrorDto(
        resource = e.resource,
        status = e.status,
        detail = e.detail,
    )

    private fun progress(p: HuimaWorkspaceLoadProgress) = HuimaWorkspaceLoadProgressDto(
        providers = p.providers,
        agents = p.agents,
        commands = p.commands,
        skills = p.skills,
    )

    private fun providers(d: ProviderData) = ProvidersDto(
        providers = d.providers.map(::provider),
        connected = d.connected,
        defaults = d.defaults,
    )

    private fun provider(p: ProviderInfo) = ProviderDto(
        id = p.id,
        name = p.name,
        source = p.source,
        models = p.models.mapValues { (_, m) -> model(m) },
    )

    private fun model(m: ModelInfo) = ModelDto(
        id = m.id,
        name = m.name,
        attachment = m.attachment,
        reasoning = m.reasoning,
        temperature = m.temperature,
        toolCall = m.toolCall,
        free = m.free,
        status = m.status,
    )

    private fun agents(d: AgentData) = AgentsDto(
        agents = d.agents.map(::agent),
        all = d.all.map(::agent),
        default = d.default,
    )

    private fun agent(a: AgentInfo) = AgentDto(
        name = a.name,
        displayName = a.displayName,
        description = a.description,
        mode = a.mode,
        native = a.native,
        hidden = a.hidden,
        color = a.color,
        deprecated = a.deprecated,
    )

    private fun command(c: CommandInfo) = CommandDto(
        name = c.name,
        description = c.description,
        source = c.source,
        hints = c.hints,
    )

    private fun skill(s: SkillInfo) = SkillDto(
        name = s.name,
        description = s.description,
        location = s.location,
    )
}
