/**
 * Huima Gateway Configuration Constants
 * Centralized configuration for all API endpoints, headers, and settings
 */

/** Environment variable for custom Huima API URL */
export const ENV_HUIMA_API_URL = "HUIMA_API_URL"

/** Default Huima API URL */
export const DEFAULT_HUIMA_API_URL = "https://api.huima.ai"

/** Base URL for Huima API - can be overridden by HUIMA_API_URL env var */
export const HUIMA_API_BASE = process.env[ENV_HUIMA_API_URL] || DEFAULT_HUIMA_API_URL

/** Default base URL for OpenRouter-compatible endpoint */
export const HUIMA_OPENROUTER_BASE = `${HUIMA_API_BASE}/api/openrouter`

/** Device auth polling interval in milliseconds */
export const POLL_INTERVAL_MS = 3000

/** Default model for authenticated users */
export const DEFAULT_MODEL = "huima-auto/balanced"

/** Default model for anonymous/free usage */
export const DEFAULT_FREE_MODEL = "huima-auto/free"

/** Token expiration duration in milliseconds (1 year) */
export const TOKEN_EXPIRATION_MS = 365 * 24 * 60 * 60 * 1000

/** User-Agent header base value for requests */
export const USER_AGENT_BASE = "opencode-huima-provider"

/** Content-Type header value for requests */
export const CONTENT_TYPE = "application/json"

/** Default provider name */
export const DEFAULT_PROVIDER_NAME = "huima"

/** Default API key for anonymous requests */
export const ANONYMOUS_API_KEY = "anonymous"

/** Fetch timeout for model requests in milliseconds (10 seconds) */
export const MODELS_FETCH_TIMEOUT_MS = 10 * 1000

/**
 * Header constants for HuimaCode API requests
 */
export const HEADER_ORGANIZATIONID = "X-HUIMACODE-ORGANIZATIONID"
export const HEADER_TASKID = "X-HUIMACODE-TASKID"
export const HEADER_PROJECTID = "X-HUIMACODE-PROJECTID"
export const HEADER_TESTER = "X-HUIMACODE-TESTER"
export const HEADER_EDITORNAME = "X-HUIMACODE-EDITORNAME"
export const HEADER_MACHINEID = "X-HUIMACODE-MACHINEID"

/** Default editor name value */
export const DEFAULT_EDITOR_NAME = "Huima CLI"

/** Environment variable name for custom editor name */
export const ENV_EDITOR_NAME = "HUIMACODE_EDITOR_NAME"

/** Environment variable name for version (set by CLI at startup) */
export const ENV_VERSION = "HUIMACODE_VERSION"

/** Tester header value for suppressing warnings */
export const TESTER_SUPPRESS_VALUE = "SUPPRESS"

/** Header name for feature tracking */
export const HEADER_FEATURE = "X-HUIMACODE-FEATURE"

/** Environment variable name for feature override */
export const ENV_FEATURE = "HUIMACODE_FEATURE"

export const PROMPTS = ["codex", "gemini", "beast", "anthropic", "trinity", "anthropic_without_todo", "ling"] as const

export const AI_SDK_PROVIDERS = ["alibaba", "anthropic", "openai", "openai-compatible", "openrouter"] as const
