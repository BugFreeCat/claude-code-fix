import type { Span } from '@opentelemetry/api'
import type { AssistantMessage, UserMessage } from '../../types/message.js'

export type { Span }
export type LLMRequestNewContext = {
  messages?: (UserMessage | AssistantMessage)[]
  systemPrompt?: string
  tools?: unknown[]
  querySource?: string
}

export function isBetaTracingEnabled(): boolean {
  return false
}

export function isEnhancedTelemetryEnabled(): boolean {
  return false
}

export function startInteractionSpan(_userPrompt: string): Span {
  return { end: () => {}, spanContext: () => ({ spanId: '', traceId: '', traceFlags: 0 }), setAttribute: () => ({} as Span), setAttributes: () => ({} as Span), addEvent: () => ({} as Span), addLink: () => ({} as Span), setStatus: () => ({} as Span), updateName: () => ({} as Span), recordException: () => {}, isRecording: () => false } as unknown as Span
}

export function endInteractionSpan(): void {}

export function startLLMRequestSpan(
  _model?: string,
  _context?: LLMRequestNewContext,
  _messages?: unknown,
  _isFastMode?: boolean,
): Span {
  return startInteractionSpan('')
}

export function endLLMRequestSpan(
  _span: Span,
  _args?: Record<string, unknown>,
): void {}

export function startToolSpan(
  _toolName: string,
  _args?: Record<string, unknown>,
  _body?: string,
): Span {
  return startInteractionSpan('')
}

export function startToolBlockedOnUserSpan(): Span {
  return startInteractionSpan('')
}

export function endToolBlockedOnUserSpan(
  _spanOrDecision: Span | string,
  _args?: Record<string, unknown> | string,
): void {}

export function startToolExecutionSpan(): Span {
  return startInteractionSpan('')
}

export function endToolExecutionSpan(_metadata?: Record<string, unknown>): void {}

export function endToolSpan(_toolResult?: string, _resultTokens?: number): void {}

export function addToolContentEvent(
  _content: string,
  _args?: Record<string, unknown>,
): void {}

export function getCurrentSpan(): Span | null {
  return null
}

export async function executeInSpan<T>(
  _name: string,
  fn: () => Promise<T>,
): Promise<T> {
  return fn()
}

export function startHookSpan(_hookName: string, _hookEvent?: string, _count?: number, _args?: Record<string, unknown>): Span {
  return startInteractionSpan('')
}

export function endHookSpan(_span: Span, _args?: Record<string, unknown>): void {}
