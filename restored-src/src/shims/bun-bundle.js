// Shim for bun:bundle - replaces Bun's dead-code elimination feature flags
// All feature flags return false (community build, no ant-only features)
export function feature(_name) {
  return false
}
