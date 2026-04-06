// stub: @anthropic-ai/sandbox-runtime - Anthropic private package
// Provides no-op implementations so community build runs without sandbox support

export class SandboxManager {
  static getFsReadConfig() { return null }
  static getFsWriteConfig() { return null }
  static getNetworkRestrictionConfig() { return null }
  static getIgnoreViolations() { return null }
  static getAllowUnixSockets() { return true }
  static getAllowLocalBinding() { return true }
  static getEnableWeakerNestedSandbox() { return false }
  static getProxyPort() { return null }
  static getSocksProxyPort() { return null }
  static getLinuxHttpSocketPath() { return null }
  static getLinuxSocksSocketPath() { return null }
  static async waitForNetworkInitialization() {}
  static getSandboxViolationStore() { return null }
  static annotateStderrWithSandboxFailures(stderr) { return stderr }
  static async cleanupAfterCommand() {}
  static isSandboxingEnabled() { return false }
  static isSandboxEnabledInSettings() { return false }
  static areUnsandboxedCommandsAllowed() { return true }
  static isAutoAllowBashIfSandboxedEnabled() { return false }
  static isSupportedPlatform() { return false }
  static async checkDependencies(_opts) { return { available: false, reason: 'sandbox-runtime not available in community build' } }
  static wrapWithSandbox(cmd, _opts) { return cmd }
  static async initialize(_config, callback) { return callback() }
  static updateConfig(_config) {}
  static reset() {}
}

export class SandboxViolationStore {
  getViolations() { return [] }
  addViolation(_v) {}
  clear() {}
}

export const SandboxRuntimeConfigSchema = {
  parse: (v) => v,
  safeParse: (v) => ({ success: true, data: v }),
}

// All other exported types/values are stubs
export const FsReadRestrictionConfig = undefined
export const FsWriteRestrictionConfig = undefined
export const IgnoreViolationsConfig = undefined
export const NetworkHostPattern = undefined
export const NetworkRestrictionConfig = undefined
export const SandboxAskCallback = undefined
export const SandboxDependencyCheck = undefined
export const SandboxRuntimeConfig = undefined
export const SandboxViolationEvent = undefined
