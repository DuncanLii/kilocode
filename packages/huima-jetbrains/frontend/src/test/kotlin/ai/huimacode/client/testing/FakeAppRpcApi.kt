package ai.huimacode.client.testing

import ai.huimacode.rpc.HuimaAppRpcApi
import ai.huimacode.rpc.dto.HealthDto
import ai.huimacode.rpc.dto.HuimaAppStateDto
import ai.huimacode.rpc.dto.HuimaAppStatusDto
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow

/**
 * Fake [HuimaAppRpcApi] for testing.
 *
 * Push state changes via [state]. Health check returns [health].
 *
 * Every `suspend` method asserts it is NOT called on the EDT.
 */
class FakeAppRpcApi : HuimaAppRpcApi {

    val state = MutableStateFlow(HuimaAppStateDto(HuimaAppStatusDto.DISCONNECTED))
    var health = HealthDto(healthy = true, version = "1.0.0")

    var connected = false
        private set
    var retries = 0
        private set

    override suspend fun connect() {
        assertNotEdt("connect")
        connected = true
    }

    override suspend fun state(): Flow<HuimaAppStateDto> {
        assertNotEdt("state")
        return state
    }

    override suspend fun health(): HealthDto {
        assertNotEdt("health")
        return health
    }

    override suspend fun retry() {
        assertNotEdt("retry")
        retries += 1
    }

    override suspend fun restart() {
        assertNotEdt("restart")
    }

    override suspend fun reinstall() {
        assertNotEdt("reinstall")
    }
}
