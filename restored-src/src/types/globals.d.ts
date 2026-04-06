// Global declarations for Bun build-time macros
declare const MACRO: {
  (...args: any[]): any;
  VERSION: string;
  PACKAGE_URL: string;
  NATIVE_PACKAGE_URL: string;
  FEEDBACK_CHANNEL: string;
  [key: string]: any;
};

// ANT-ONLY internal components (dead code in external builds)
declare function GateOverridesWarning(): null;
declare function ExperimentEnrollmentNotice(): null;

// ANT-ONLY internal constants
declare const HOOK_TIMING_DISPLAY_THRESHOLD_MS: number;

// ANT-ONLY internal model functions (used via dead-code branches)
declare function resolveAntModel(model: string): any;
declare function getAntModelOverrideConfig(): any;
declare function getAntModels(): any[];
declare function getAntModelOverrideSection(): string | null;

// PromiseWithResolvers polyfill for older Node/TS targets
interface PromiseWithResolvers<T> {
  promise: Promise<T>;
  resolve: (value: T | PromiseLike<T>) => void;
  reject: (reason?: any) => void;
}

// Augment Anthropic SDK types to include newer/additional fields
declare module "@anthropic-ai/sdk/resources/beta/messages/messages" {
  interface BetaUsage {
    server_tool_use?: number | null;
    speed?: number | null;
    cache_creation?: any | null;
    iterations?: number | null;
  }
  interface BetaMessageDeltaUsage {
    input_tokens?: number | null;
    cache_creation_input_tokens?: number | null;
    cache_read_input_tokens?: number | null;
    cache_creation?: any | null;
    iterations?: number | null;
  }
}

declare module "bun:bundle" {
  const bundle: any;
  export default bundle;
}

declare module "*.md" {
  const content: string;
  export default content;
}

// Ink custom JSX elements - must be declared in global scope for react-jsx transform
declare namespace React {
  namespace JSX {
    interface IntrinsicElements {
      'ink-box': {
        ref?: any;
        style?: any;
        tabIndex?: number;
        autoFocus?: boolean;
        onClick?: (event: any) => void;
        onFocus?: (event: any) => void;
        onFocusCapture?: (event: any) => void;
        onBlur?: (event: any) => void;
        onBlurCapture?: (event: any) => void;
        onKeyDown?: (event: any) => void;
        onKeyDownCapture?: (event: any) => void;
        onMouseEnter?: () => void;
        onMouseLeave?: () => void;
        children?: any;
        [key: string]: any;
      };
      'ink-text': {
        style?: any;
        textStyles?: any;
        children?: any;
        [key: string]: any;
      };
      'ink-virtual-text': {
        style?: any;
        textStyles?: any;
        children?: any;
        [key: string]: any;
      };
      'ink-link': {
        href?: string;
        children?: any;
        [key: string]: any;
      };
      'ink-open': {
        [key: string]: any;
      };
      'ink-opening': {
        [key: string]: any;
      };
      'ink-raw-ansi': {
        rawText?: string;
        rawWidth?: number;
        rawHeight?: number;
        [key: string]: any;
      };
      'ink-progress': {
        [key: string]: any;
      };
      'ink-root': {
        style?: any;
        children?: any;
        [key: string]: any;
      };
    }
  }
}
