@file:Suppress("UnstableApiUsage")

package ai.huimacode.backend.rpc

import ai.huimacode.rpc.HuimaAppRpcApi
import com.intellij.platform.rpc.backend.RemoteApiProvider
import fleet.rpc.remoteApiDescriptor

internal class HuimaAppRpcApiProvider : RemoteApiProvider {
    override fun RemoteApiProvider.Sink.remoteApis() {
        remoteApi(remoteApiDescriptor<HuimaAppRpcApi>()) {
            HuimaAppRpcApiImpl()
        }
    }
}
