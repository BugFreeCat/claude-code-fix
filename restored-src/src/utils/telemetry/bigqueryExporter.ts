import type { AggregationTemporality, PushMetricExporter, ResourceMetrics } from '@opentelemetry/sdk-metrics'
import { ExportResultCode } from '@opentelemetry/core'
import type { ExportResult } from '@opentelemetry/core'

export class BigQueryMetricsExporter implements PushMetricExporter {
  selectAggregationTemporality(): AggregationTemporality {
    const { AggregationTemporality } = require('@opentelemetry/sdk-metrics')
    return AggregationTemporality.DELTA
  }

  async export(
    _metrics: ResourceMetrics,
    resultCallback: (result: ExportResult) => void,
  ): Promise<void> {
    resultCallback({ code: ExportResultCode.SUCCESS })
  }

  async shutdown(): Promise<void> {}

  async forceFlush(): Promise<void> {}
}
