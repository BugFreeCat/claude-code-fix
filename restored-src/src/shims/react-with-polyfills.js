// react-with-polyfills.js
// Re-exports all of React, and adds useEffectEvent polyfill for React reconcilers
// that don't support it (like ink's react-reconciler@0.31.0)

import * as React from 'react'

// Polyfill useEffectEvent: behaves like useCallback with stable identity.
// The React canary version makes the callback always see latest values,
// but useCallback is sufficient for our purposes.
const useEffectEvent = React.useEffectEvent ?? function useEffectEvent(fn) {
  const ref = React.useRef(fn)
  React.useLayoutEffect(() => {
    ref.current = fn
  })
  return React.useCallback((...args) => ref.current(...args), [])
}

export * from 'react'
export { useEffectEvent }
export default React
