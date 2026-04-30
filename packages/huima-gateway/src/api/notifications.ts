import { z } from "zod"
import { HUIMA_API_BASE } from "./constants.js"

/**
 * Huima notification schema
 */
export const HuimacodeNotificationSchema = z.object({
  id: z.string(),
  title: z.string(),
  message: z.string(),
  action: z
    .object({
      actionText: z.string(),
      actionURL: z.string(),
    })
    .optional(),
  showIn: z.array(z.string()).optional(),
  suggestModelId: z.string().optional(),
})

export type HuimacodeNotification = z.infer<typeof HuimacodeNotificationSchema>

const NotificationsResponseSchema = z.object({
  notifications: z.array(HuimacodeNotificationSchema),
})

const NOTIFICATIONS_TIMEOUT_MS = 5000

/**
 * Fetch notifications from Huima API
 *
 * @param options - Configuration with token and optional organization ID
 * @returns Array of notifications from the Huima API (clients filter by showIn)
 */
export async function fetchHuimacodeNotifications(options: {
  huimacodeToken?: string
  huimacodeOrganizationId?: string
}): Promise<HuimacodeNotification[]> {
  const token = options.huimacodeToken
  if (!token) return []

  const url = `${HUIMA_API_BASE}/api/users/notifications`

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(NOTIFICATIONS_TIMEOUT_MS),
    })

    if (!response.ok) return []

    const json = await response.json()
    const result = NotificationsResponseSchema.safeParse(json)

    if (!result.success) return []

    return result.data.notifications
  } catch {
    return []
  }
}
