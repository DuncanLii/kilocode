package ai.huimacode.backend.app

import ai.huimacode.jetbrains.api.model.Config
import ai.huimacode.jetbrains.api.model.HuimaNotifications200ResponseInner
import ai.huimacode.jetbrains.api.model.HuimaProfile200Response

/**
 * Full application lifecycle state, combining CLI transport connection
 * status with data-loading progress.
 *
 * [ConnectionState] stays internal to [HuimaConnectionService] for the
 * transport layer. This sealed class is what the frontend observes.
 */
sealed class HuimaAppState {
    data object Disconnected : HuimaAppState()
    data object Connecting : HuimaAppState()
    data class Loading(val progress: LoadProgress) : HuimaAppState()
    data class Ready(val data: AppData) : HuimaAppState()
    data class Error(val message: String, val errors: List<LoadError> = emptyList()) : HuimaAppState()
}

/**
 * Tracks which global data fetches have completed during the [HuimaAppState.Loading] phase.
 */
data class LoadProgress(
    val config: Boolean = false,
    val notifications: Boolean = false,
    val profile: ProfileResult = ProfileResult.PENDING,
)

/** Outcome of the profile fetch. */
enum class ProfileResult { PENDING, LOADED, NOT_LOGGED_IN }

/**
 * Error detail for a single resource that failed to load.
 */
data class LoadError(
    val resource: String,
    val status: Int? = null,
    val detail: String? = null,
)

data class ConfigWarning(
    val path: String,
    val message: String,
    val detail: String? = null,
)

/**
 * All global data that has been successfully loaded.
 * Present only in [HuimaAppState.Ready].
 */
data class AppData(
    val profile: HuimaProfile200Response?,
    val config: Config,
    val notifications: List<HuimaNotifications200ResponseInner>,
    val warnings: List<ConfigWarning> = emptyList(),
)
