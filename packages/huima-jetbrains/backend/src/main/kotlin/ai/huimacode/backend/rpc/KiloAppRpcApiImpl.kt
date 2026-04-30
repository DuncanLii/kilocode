@file:Suppress("UnstableApiUsage")

package ai.huimacode.backend.rpc

import ai.huimacode.backend.app.HuimaAppState
import ai.huimacode.backend.app.HuimaBackendAppService
import ai.huimacode.backend.app.ConfigWarning
import ai.huimacode.backend.app.LoadError
import ai.huimacode.backend.app.LoadProgress
import ai.huimacode.backend.app.ProfileResult
import ai.huimacode.rpc.HuimaAppRpcApi
import ai.huimacode.rpc.dto.ConfigWarningDto
import ai.huimacode.rpc.dto.HealthDto
import ai.huimacode.rpc.dto.HuimaAppStateDto
import ai.huimacode.rpc.dto.HuimaAppStatusDto
import ai.huimacode.rpc.dto.LoadErrorDto
import ai.huimacode.rpc.dto.LoadProgressDto
import ai.huimacode.rpc.dto.ProfileStatusDto
import com.intellij.openapi.components.service
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.map

/**
 * Backend implementation of [HuimaAppRpcApi].
 *
 * Delegates directly to the app-level [HuimaBackendAppService] —
 * no project resolution needed since all operations are app-scoped.
 */
class HuimaAppRpcApiImpl : HuimaAppRpcApi {

    private val app: HuimaBackendAppService get() = service()

    override suspend fun connect() = app.connect()

    override suspend fun state(): Flow<HuimaAppStateDto> =
        app.appState.map(::dto).distinctUntilChanged()

    override suspend fun health(): HealthDto = app.health()

    override suspend fun retry() = app.retry()

    override suspend fun restart() = app.restart()

    override suspend fun reinstall() = app.reinstall()

    private fun dto(state: HuimaAppState): HuimaAppStateDto =
        when (state) {
            HuimaAppState.Disconnected -> HuimaAppStateDto(HuimaAppStatusDto.DISCONNECTED)
            HuimaAppState.Connecting -> HuimaAppStateDto(HuimaAppStatusDto.CONNECTING)
            is HuimaAppState.Loading -> HuimaAppStateDto(
                status = HuimaAppStatusDto.LOADING,
                progress = progress(state.progress),
            )
            is HuimaAppState.Ready -> HuimaAppStateDto(
                status = HuimaAppStatusDto.READY,
                progress = LoadProgressDto(
                    config = true,
                    notifications = true,
                    profile = if (state.data.profile != null) ProfileStatusDto.LOADED
                        else ProfileStatusDto.NOT_LOGGED_IN,
                ),
                warnings = state.data.warnings.map(::warning),
            )
            is HuimaAppState.Error -> HuimaAppStateDto(
                status = HuimaAppStatusDto.ERROR,
                error = state.message,
                errors = state.errors.map(::error),
            )
        }

    private fun progress(p: LoadProgress) = LoadProgressDto(
        config = p.config,
        notifications = p.notifications,
        profile = when (p.profile) {
            ProfileResult.PENDING -> ProfileStatusDto.PENDING
            ProfileResult.LOADED -> ProfileStatusDto.LOADED
            ProfileResult.NOT_LOGGED_IN -> ProfileStatusDto.NOT_LOGGED_IN
        },
    )

    private fun error(e: LoadError) = LoadErrorDto(
        resource = e.resource,
        status = e.status,
        detail = e.detail,
    )

    private fun warning(w: ConfigWarning) = ConfigWarningDto(
        path = w.path,
        message = w.message,
        detail = w.detail,
    )
}
