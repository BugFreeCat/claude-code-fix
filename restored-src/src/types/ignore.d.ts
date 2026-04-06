// Type stub for 'ignore' package
declare module 'ignore' {
  export interface Ignore {
    add(patterns: string | Ignore | readonly (string | Ignore)[]): this
    filter(pathnames: readonly string[]): string[]
    createFilter(): (pathname: string) => boolean
    ignores(pathname: string): boolean
    test(pathname: string): { ignored: boolean; unignored: boolean; rule?: { pattern: string; negative: boolean } }
  }

  export interface Options {
    ignorecase?: boolean
    ignoreCase?: boolean
    allowRelativePaths?: boolean
  }

  function ignore(options?: Options): Ignore

  namespace ignore {
    export function isPathValid(pathname: string): boolean
  }

  export default ignore
}
