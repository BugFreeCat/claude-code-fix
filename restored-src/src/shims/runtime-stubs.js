// runtime-stubs.js
// Unified runtime stub for all private/unavailable Anthropic packages.
// All exported values are no-op implementations safe for community build.

// ---- @ant/claude-for-chrome-mcp ----
export const BROWSER_TOOLS = []
export const createClaudeForChromeMcpServer = () => null

// ---- @ant/computer-use-mcp / @ant/computer-use-input / @ant/computer-use-swift ----
export const buildComputerUseTools = () => []
export const ComputerUseAPI = null
export const targetImageSize = null
export const ScreenshotResult = null
export const ScreenshotDims = null
export const RunningApp = null
export const ResolvePrepareCaptureResult = null
export const InstalledApp = null
export const FrontmostApp = null
export const DisplayGeometry = null
export const DEFAULT_GRANT_FLAGS = {}
export const CuPermissionResponse = null
export const CuPermissionRequest = null
export const CuCallToolResult = null
export const createComputerUseMcpServer = () => null
export const ComputerUseSessionContext = null
export const ComputerExecutor = null
export const bindSessionContext = () => null
export const API_RESIZE_PARAMS = null
export const Logger = null
export const CuSubGates = null
export const CoordinateMode = null
export const ComputerUseHostAdapter = null
export const getSentinelCategory = () => null
export const ComputerUseInputAPI = null
export const ComputerUseInput = null

// ---- @anthropic-ai/mcpb ----
export const McpbManifest = null
export const McpbManifestSchema = null
export const McpbUserConfigurationOption = null
export const getMcpConfigForManifest = () => null

// ---- @anthropic-ai/sandbox-runtime (moved to dedicated stub) ----
export const SandboxManager = {
  getFsReadConfig: () => null,
  getFsWriteConfig: () => null,
  getNetworkRestrictionConfig: () => null,
  getIgnoreViolations: () => null,
  getAllowUnixSockets: () => true,
  getAllowLocalBinding: () => true,
  getEnableWeakerNestedSandbox: () => false,
  getProxyPort: () => null,
  getSocksProxyPort: () => null,
  getLinuxHttpSocketPath: () => null,
  getLinuxSocksSocketPath: () => null,
  waitForNetworkInitialization: async () => {},
  getSandboxViolationStore: () => null,
  annotateStderrWithSandboxFailures: (s) => s,
  cleanupAfterCommand: async () => {},
  isSandboxingEnabled: () => false,
  isSandboxEnabledInSettings: () => false,
  areUnsandboxedCommandsAllowed: () => true,
  isAutoAllowBashIfSandboxedEnabled: () => false,
  isSupportedPlatform: () => false,
  checkDependencies: async () => ({ available: false }),
  wrapWithSandbox: (cmd) => cmd,
  initialize: async (_config, callback) => callback(),
  updateConfig: () => {},
  reset: () => {},
}
export const SandboxViolationStore = class {
  getViolations() { return [] }
  addViolation() {}
  clear() {}
}
export const SandboxRuntimeConfigSchema = { parse: (v) => v, safeParse: (v) => ({ success: true, data: v }) }
export const SandboxViolationEvent = null
export const SandboxRuntimeConfig = null
export const SandboxDependencyCheck = null
export const SandboxAskCallback = null
export const NetworkRestrictionConfig = null
export const NetworkHostPattern = null
export const IgnoreViolationsConfig = null
export const FsWriteRestrictionConfig = null
export const FsReadRestrictionConfig = null

// ---- @anthropic-ai/bedrock-sdk / foundry-sdk / vertex-sdk ----
export const AnthropicBedrock = null
export const AnthropicFoundry = null
export const AnthropicVertex = null
export const BedrockClient = null

// ---- @aws-sdk/client-bedrock / client-sts / credential-providers ----
export const GetCallerIdentityCommand = null
export const STSClient = null
export const fromIni = () => null
export const GetInferenceProfileCommand = null
export const ListInferenceProfilesCommand = null

// ---- @azure/identity ----
export const DefaultAzureCredential = null
export const getBearerTokenProvider = () => null

// ---- cacache / fflate / plist / yaml / turndown / cli-highlight / sharp ----
export const ls = async () => []
export const rm = async () => {}
export const parse = () => null
export const unzipSync = () => null
export const zipSync = () => null
export const sharp = null
export const supportsLanguage = () => false
export const highlight = (code) => code
export const isNativeAudioAvailable = () => false
export const isNativeRecordingActive = () => false
export const startNativeRecording = async () => {}
export const stopNativeRecording = async () => {}
export const getNativeModule = () => null
export const waitForUrlEvent = async () => {}

// ---- @anthropic-ai/claude-agent-sdk ----
export const PermissionMode = null

// fallback default export
export default {}
