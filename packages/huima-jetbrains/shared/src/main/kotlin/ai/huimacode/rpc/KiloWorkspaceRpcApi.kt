package ai.huimacode.rpc

import ai.huimacode.rpc.dto.HuimaWorkspaceStateDto
import com.intellij.platform.rpc.RemoteApiProviderService
import fleet.rpc.RemoteApi
import fleet.rpc.Rpc
import fleet.rpc.remoteApiDescriptor
import kotlinx.coroutines.flow.Flow

/**
 * Workspace-level RPC API exposed from backend to frontend.
 *
 * Operations are scoped to a specific directory (workspace root
 * or worktree). Each call routes to a [HuimaBackendWorkspace]
 * via the workspace manager.
 */
@Rpc
interface HuimaWorkspaceRpcApi : RemoteApi<Unit> {
    companion object {
        suspend fun getInstance(): HuimaWorkspaceRpcApi {
            return RemoteApiProviderService.resolve(remoteApiDescriptor<HuimaWorkspaceRpcApi>())
        }
    }

    /**
     * Resolve the real project directory as seen by the backend.
     *
     * In split mode, the frontend's [Project.getBasePath] returns a
     * synthetic sandbox path. This method returns the backend's actual
     * project directory so the frontend can use it for CLI server calls.
     */
    suspend fun resolveProjectDirectory(hint: String): String

    /** Observe workspace state loading progress. */
    suspend fun state(directory: String): Flow<HuimaWorkspaceStateDto>

    /** Trigger a full reload of workspace data. */
    suspend fun reload(directory: String)
}
