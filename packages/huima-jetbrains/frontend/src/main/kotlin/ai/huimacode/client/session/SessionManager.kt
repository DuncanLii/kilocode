package ai.huimacode.client.session

import ai.huimacode.rpc.dto.SessionDto
import com.intellij.openapi.actionSystem.DataKey

interface SessionManager {
    companion object {
        val KEY = DataKey.create<SessionManager>("ai.huimacode.client.session.SessionManager")
    }

    fun newSession()

    fun openSession(session: SessionDto)
}
