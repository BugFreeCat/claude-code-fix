import type { Ref } from 'react';
import type { DOMElement } from './dom.js';
import type { Styles, TextStyles } from './styles.js';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'ink-box': {
        ref?: Ref<DOMElement>;
        style?: Styles;
        tabIndex?: number;
        autoFocus?: boolean;
        onClick?: (event: unknown) => void;
        onFocus?: (event: unknown) => void;
        onFocusCapture?: (event: unknown) => void;
        onBlur?: (event: unknown) => void;
        onBlurCapture?: (event: unknown) => void;
        onKeyDown?: (event: unknown) => void;
        onKeyDownCapture?: (event: unknown) => void;
        onMouseEnter?: () => void;
        onMouseLeave?: () => void;
        children?: React.ReactNode;
      };
      'ink-text': {
        style?: Styles;
        textStyles?: TextStyles;
        children?: React.ReactNode;
      };
      'ink-virtual-text': {
        style?: Styles;
        textStyles?: TextStyles;
        children?: React.ReactNode;
      };
      'ink-link': {
        href?: string;
        children?: React.ReactNode;
      };
      'ink-open': {
        [key: string]: unknown;
      };
      'ink-opening': {
        [key: string]: unknown;
      };
      'ink-raw-ansi': {
        rawText?: string;
        rawWidth?: number;
        rawHeight?: number;
      };
      'ink-progress': {
        [key: string]: unknown;
      };
      'ink-root': {
        style?: Styles;
        children?: React.ReactNode;
      };
    }
  }
}
