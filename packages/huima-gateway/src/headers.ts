import {
  HEADER_ORGANIZATIONID,
  HEADER_TASKID,
  HEADER_PROJECTID,
  HEADER_TESTER,
  HEADER_EDITORNAME,
  HEADER_MACHINEID,
  HEADER_FEATURE,
  USER_AGENT_BASE,
  CONTENT_TYPE,
  DEFAULT_EDITOR_NAME,
  ENV_EDITOR_NAME,
  ENV_VERSION,
  TESTER_SUPPRESS_VALUE,
  ENV_FEATURE,
} from "./api/constants.js"

/**
 * Header constants for HuimaCode API requests
 * @deprecated Use HEADER_* constants from constants.ts instead
 */
export const X_HUIMACODE_ORGANIZATIONID = HEADER_ORGANIZATIONID
export const X_HUIMACODE_TASKID = HEADER_TASKID
export const X_HUIMACODE_PROJECTID = HEADER_PROJECTID
export const X_HUIMACODE_TESTER = HEADER_TESTER
export const X_HUIMACODE_EDITORNAME = HEADER_EDITORNAME
export const X_HUIMACODE_MACHINEID = HEADER_MACHINEID
export const X_HUIMACODE_FEATURE = HEADER_FEATURE

/**
 * Get feature header value from HUIMACODE_FEATURE env var.
 * Returns undefined when not set — the gateway stores NULL (unattributed).
 * Callers must explicitly set the env var to get attribution.
 */
export function getFeatureHeader(): string | undefined {
  return process.env[ENV_FEATURE] || undefined
}

/**
 * Get User-Agent header value.
 * Appends the version from HUIMACODE_VERSION when available.
 */
export function getUserAgent(): string {
  const version = process.env[ENV_VERSION]
  return version ? `${USER_AGENT_BASE}/${version}` : USER_AGENT_BASE
}

/**
 * Default headers for HuimaCode requests
 */
export function getDefaultHeaders(): Record<string, string> {
  return {
    "User-Agent": getUserAgent(),
    "Content-Type": CONTENT_TYPE,
  }
}

/**
 * Get editor name header value
 * When HUIMACODE_EDITOR_NAME is set explicitly, use it verbatim (the caller is
 * responsible for including the version, e.g. "Visual Studio Code 1.114.0").
 * Otherwise defaults to "Huima CLI" and appends HUIMACODE_VERSION when available.
 */
export function getEditorNameHeader(): string {
  const custom = process.env[ENV_EDITOR_NAME]
  if (custom) return custom
  const version = process.env[ENV_VERSION]
  return version ? `${DEFAULT_EDITOR_NAME} ${version}` : DEFAULT_EDITOR_NAME
}

/**
 * Build HuimaCode-specific headers from metadata and options
 */
export function buildHuimaHeaders(
  metadata?: { taskId?: string; projectId?: string },
  options?: {
    huimacodeOrganizationId?: string
    huimacodeTesterWarningsDisabledUntil?: number
    machineId?: string
  },
): Record<string, string> {
  const feature = getFeatureHeader()
  const headers: Record<string, string> = {
    [X_HUIMACODE_EDITORNAME]: getEditorNameHeader(),
    ...(feature ? { [X_HUIMACODE_FEATURE]: feature } : {}),
  }

  if (metadata?.taskId) {
    headers[X_HUIMACODE_TASKID] = metadata.taskId
  }

  if (options?.huimacodeOrganizationId) {
    headers[X_HUIMACODE_ORGANIZATIONID] = options.huimacodeOrganizationId

    if (metadata?.projectId) {
      headers[X_HUIMACODE_PROJECTID] = metadata.projectId
    }
  }

  // Add X-HUIMACODE-TESTER: SUPPRESS header if the setting is enabled
  if (options?.huimacodeTesterWarningsDisabledUntil && options.huimacodeTesterWarningsDisabledUntil > Date.now()) {
    headers[X_HUIMACODE_TESTER] = TESTER_SUPPRESS_VALUE
  }

  if (options?.machineId) {
    headers[X_HUIMACODE_MACHINEID] = options.machineId
  }

  return headers
}
