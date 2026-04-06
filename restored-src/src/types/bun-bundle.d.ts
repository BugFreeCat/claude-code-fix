declare module "bun:bundle" {
  const bundle: any;
  export default bundle;
}

declare const MACRO: {
  (...args: any[]): any;
  VERSION: string;
  PACKAGE_URL: string;
  NATIVE_PACKAGE_URL: string;
  FEEDBACK_CHANNEL: string;
  [key: string]: any;
};
