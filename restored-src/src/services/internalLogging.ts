import memoize from 'lodash-es/memoize.js'
import type { ToolPermissionContext } from '../Tool.js'

export const getContainerId = memoize(async (): Promise<string | null> => {
  return null
})

export async function logPermissionContextForAnts(
  _toolPermissionContext: ToolPermissionContext | null,
  _moment: 'summary' | 'initialization',
): Promise<void> {}
