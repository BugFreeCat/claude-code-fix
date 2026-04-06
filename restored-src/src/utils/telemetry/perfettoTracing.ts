export type TraceEventPhase = 'B' | 'E' | 'X' | 'i' | 'n' | 'I' | 'C' | 'b' | 'e' | 'n' | 's' | 't' | 'f' | 'P' | 'N' | 'O' | 'D' | 'M' | 'V' | 'R' | 'c'

export type TraceEvent = {
  name: string
  ph: TraceEventPhase
  ts: number
  pid: number
  tid: number
  args?: Record<string, unknown>
  dur?: number
  id?: string
  cat?: string
}

export function initializePerfettoTracing(): void {}

export function isPerfettoTracingEnabled(): boolean {
  return false
}

export function registerAgent(_agentId: string, _args?: Record<string, unknown>, _parentSessionId?: string): void {}

export function unregisterAgent(_agentId: string): void {}

export function startLLMRequestPerfettoSpan(_args: Record<string, unknown>): string {
  return ''
}

export function endLLMRequestPerfettoSpan(
  _spanId: string,
  _args?: Record<string, unknown>,
): void {}

export function startToolPerfettoSpan(
  _toolName: string,
  _args?: Record<string, unknown>,
): string {
  return ''
}

export function endToolPerfettoSpan(
  _spanId: string,
  _args?: Record<string, unknown>,
): void {}

export function startUserInputPerfettoSpan(_context?: string): string {
  return ''
}

export function endUserInputPerfettoSpan(
  _spanId: string,
  _args?: Record<string, unknown>,
): void {}

export function emitPerfettoInstant(
  _name: string,
  _args?: Record<string, unknown>,
): void {}

export function emitPerfettoCounter(
  _name: string,
  _value: number,
  _args?: Record<string, unknown>,
): void {}

export function startInteractionPerfettoSpan(_userPrompt?: string): string {
  return ''
}

export function endInteractionPerfettoSpan(_spanId: string): void {}

export function getPerfettoEvents(): TraceEvent[] {
  return []
}

export function resetPerfettoTracer(): void {}

export async function triggerPeriodicWriteForTesting(): Promise<void> {}

export function evictStaleSpansForTesting(): void {}

export const MAX_EVENTS_FOR_TESTING = 0

export function evictOldestEventsForTesting(): void {}
