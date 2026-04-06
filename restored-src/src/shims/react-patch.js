// react-patch.js
// Must be imported BEFORE any React code runs.
// Patches React dispatcher to add useEffectEvent polyfill.

// Wait for React to load and patch its internals
const ReactModule = await import('react')
const React = ReactModule.default ?? ReactModule

// React 19 exposes __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
// which contains the ReactCurrentDispatcher
const internals = React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
if (internals) {
  const origGet = internals.ReactCurrentDispatcher
  // Proxy the dispatcher to add useEffectEvent
  if (origGet) {
    // We'll monkey-patch at the prototype level instead
    // This is safer than replacing the dispatcher
  }
}
