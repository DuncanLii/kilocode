// Huima notification types (mirrored from huima-gateway)
export interface HuimacodeNotificationAction {
  actionText: string
  actionURL: string
}

export interface HuimacodeNotification {
  id: string
  title: string
  message: string
  action?: HuimacodeNotificationAction
  showIn?: string[]
  suggestModelId?: string
}

// Profile types from huima-gateway
export interface HuimacodeBalance {
  balance: number
}

export interface ProfileData {
  profile: {
    email: string
    name?: string
    organizations?: Array<{ id: string; name: string; role: string }>
  }
  balance: HuimacodeBalance | null
  currentOrgId: string | null
}
