import type { Meter } from '@opentelemetry/api'

export function bootstrapTelemetry(): void {}

export function parseExporterTypes(_value: string | undefined): string[] {
  return []
}

export function isTelemetryEnabled(): boolean {
  return false
}

export async function initializeTelemetry(): Promise<Meter> {
  const { createNoopMeter } = await import('@opentelemetry/api')
  return createNoopMeter()
}

export async function flushTelemetry(): Promise<void> {}
