@file:Suppress("UnstableApiUsage")

package ai.huimacode.backend.rpc

import ai.huimacode.rpc.HuimaSessionRpcApi
import com.intellij.platform.rpc.backend.RemoteApiProvider
import fleet.rpc.remoteApiDescriptor

internal class HuimaSessionRpcApiProvider : RemoteApiProvider {
    override fun RemoteApiProvider.Sink.remoteApis() {
        remoteApi(remoteApiDescriptor<HuimaSessionRpcApi>()) {
            HuimaSessionRpcApiImpl()
        }
    }
}
