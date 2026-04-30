declare global {
  const HUIMA_VERSION: string
  const HUIMA_CHANNEL: string
  const HUIMA_BUILD_KIND: string // huimacode_change
}

export const InstallationVersion = typeof HUIMA_VERSION === "string" ? HUIMA_VERSION : "local"
export const InstallationChannel = typeof HUIMA_CHANNEL === "string" ? HUIMA_CHANNEL : "local"
export const InstallationLocal = InstallationChannel === "local"
// huimacode_change start - distinguish release builds from source / local builds
export const InstallationBuildKind: "source" | "release" =
  typeof HUIMA_BUILD_KIND === "string" && HUIMA_BUILD_KIND === "release" ? "release" : "source"
// huimacode_change end
