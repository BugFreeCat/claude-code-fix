// SDK type augmentations - extends types from @anthropic-ai/sdk
// This file is a module (not ambient) so declare module augments the existing module

export {}

// Augment BetaUsage to add extra fields used in this codebase
// These fields are server-side extensions not in the public SDK version
declare module '@anthropic-ai/sdk/resources/beta/messages/messages.mjs' {
  // BetaStopReason - missing from this SDK version
  type BetaStopReason = 'end_turn' | 'max_tokens' | 'stop_sequence' | 'tool_use' | 'pause_turn' | 'refusal' | null

  // BetaJSONOutputFormat - structured output format
  interface BetaJSONOutputFormat {
    type: 'json'
    [key: string]: any
  }

  // BetaWebSearchTool20250305 - web search tool
  interface BetaWebSearchTool20250305 {
    type: 'web_search_20250305'
    name: 'web_search'
    max_uses?: number
    allowed_domains?: string[]
    blocked_domains?: string[]
    user_location?: {
      type: 'approximate'
      city?: string
      region?: string
      country?: string
      timezone?: string
    }
  }

  // Augment BetaUsage with server-side extension fields
  interface BetaUsage {
    server_tool_use?: {
      web_search_requests?: number
      web_fetch_requests?: number
      [key: string]: any
    } | null
    speed?: 'fast' | 'standard' | null
    inference_geo?: string | null
    iterations?: Array<{
      type: string
      input_tokens?: number
      output_tokens?: number
      [key: string]: any
    }> | null
    service_tier?: string | null
    cache_creation?: {
      ephemeral_1h_input_tokens?: number
      ephemeral_5m_input_tokens?: number
      [key: string]: any
    } | null
  }
}
