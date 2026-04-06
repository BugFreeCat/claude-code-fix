import type { Span } from '@opentelemetry/api'
import type { AssistantMessage, UserMessage } from '../../types/message.js'

export function clearBetaTracingState(): void {}

export function isBetaTracingEnabled(): boolean {
  return false
}

export function truncateContent(
  content: string,
  _maxLength?: number,
): string {
  return content
}

export interface LLMRequestNewContext {
  messages?: (UserMessage | AssistantMessage)[]
  systemPrompt?: string
  tools?: unknown[]
  querySource?: string
}

export function addBetaInteractionAttributes(
  _span: Span,
  _args?: Record<string, unknown>,
): void {}

export function addBetaLLMRequestAttributes(
  _span: Span,
  _args?: Record<string, unknown>,
): void {}

export function addBetaLLMResponseAttributes(
  _span: Span,
  _args?: Record<string, unknown>,
): void {}

export function addBetaToolInputAttributes(
  _span: Span,
  _args?: Record<string, unknown>,
): void {}

export function addBetaToolResultAttributes(
  _span: Span,
  _args?: Record<string, unknown>,
): void {}
