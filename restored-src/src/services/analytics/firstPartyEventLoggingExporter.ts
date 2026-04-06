import type { ExportResult } from '@opentelemetry/core'
import type { ReadableLogRecord, LogRecordExporter } from '@opentelemetry/sdk-logs'

export class FirstPartyEventLoggingExporter implements LogRecordExporter {
  constructor(_options: Record<string, unknown> = {}) {}

  async export(
    _logs: ReadableLogRecord[],
    resultCallback: (result: ExportResult) => void,
  ): Promise<void> {
    const { ExportResultCode } = await import('@opentelemetry/core')
    resultCallback({ code: ExportResultCode.SUCCESS })
  }

  async shutdown(): Promise<void> {}

  async forceFlush(): Promise<void> {}
}
