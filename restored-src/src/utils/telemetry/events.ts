export async function logOTelEvent(
  _eventName: string,
  _metadata: { [key: string]: string | undefined } = {},
): Promise<void> {}

export function redactIfDisabled(content: string): string {
  return '<REDACTED>'
}
