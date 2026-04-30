/**
 * Huima Gateway TUI Integration
 *
 * This module provides TUI-specific functionality for huima-gateway.
 * It requires OpenCode TUI dependencies to be injected at runtime.
 *
 * Import from "@huimacode/huima-gateway/tui" for TUI features.
 */

// ============================================================================
// TUI Dependency Injection
// ============================================================================
export { initializeTUIDependencies, getTUIDependencies, areTUIDependenciesInitialized } from "./tui/context.js"
export type { TUIDependencies } from "./tui/types.js"

// ============================================================================
// TUI Helpers
// ============================================================================
export { formatProfileInfo, getOrganizationOptions, getDefaultOrganizationSelection } from "./tui/helpers.js"

// ============================================================================
// NOTE: TUI Components Moved to OpenCode
// ============================================================================
// All TUI components with JSX have been moved to packages/opencode/src/huimacode/
// to ensure correct JSX transpilation with @opentui/solid.
//
// Components moved:
// - registerHuimaCommands -> @/huimacode/huima-commands
// - DialogHuimaTeamSelect -> @/huimacode/components/dialog-huima-team-select
// - DialogHuimaOrganization -> @/huimacode/components/dialog-huima-organization
// - DialogHuimaProfile -> @/huimacode/components/dialog-huima-profile
// - HuimaAutoMethod -> @/huimacode/components/dialog-huima-auto-method
// - HuimaNews -> @/huimacode/components/huima-news
// - NotificationBanner -> @/huimacode/components/notification-banner
// - DialogHuimaNotifications -> @/huimacode/components/dialog-huima-notifications
