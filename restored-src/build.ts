/**
 * Build script for claude-code restored source.
 * Usage: bun run build.ts
 */

import { build, type BunPlugin } from 'bun'
import { resolve } from 'path'

const srcDir = resolve(import.meta.dir, 'src')
const bunBundleShimPath = resolve(srcDir, 'shims/bun-bundle.js')
const runtimeStubPath = resolve(srcDir, 'shims/runtime-stubs.js')

/**
 * Plugin: redirect bun:bundle to a local shim that returns false for all feature flags.
 */
const bunBundleShimPlugin: BunPlugin = {
  name: 'bun:bundle-shim',
  setup(builder) {
    builder.onResolve({ filter: /^bun:bundle$/ }, () => {
      return { path: bunBundleShimPath }
    })
  },
}

/**
 * Plugin: stub all private/unavailable packages.
 * Handles napi addons and private Anthropic packages mapped to stubs.d.ts in tsconfig.
 */
const privatePackageStubPlugin: BunPlugin = {
  name: 'private-package-stubs',
  setup(builder) {
    // napi addons - use per-package shims
    const napiModules: Record<string, string> = {
      'color-diff-napi': resolve(srcDir, 'shims/color-diff-napi.js'),
      'modifiers-napi': resolve(srcDir, 'shims/modifiers-napi.js'),
      'audio-capture-napi': resolve(srcDir, 'shims/audio-capture-napi.js'),
      'image-processor-napi': resolve(srcDir, 'shims/image-processor-napi.js'),
      'url-handler-napi': resolve(srcDir, 'shims/url-handler-napi.js'),
    }
    for (const [mod, shimPath] of Object.entries(napiModules)) {
      const escapedMod = mod.replace(/[-[\]/{}()*+?.\\^$|]/g, '\\$&')
      builder.onResolve({ filter: new RegExp(`^${escapedMod}$`) }, () => ({ path: shimPath }))
    }

    // Private/unavailable packages - use unified runtime stubs
    const privatePackages = [
      '@anthropic-ai/claude-agent-sdk',
      '@anthropic-ai/mcpb',
      '@anthropic-ai/sandbox-runtime',
      '@anthropic-ai/bedrock-sdk',
      '@anthropic-ai/foundry-sdk',
      '@anthropic-ai/vertex-sdk',
      '@ant/claude-for-chrome-mcp',
      '@ant/computer-use-input',
      '@ant/computer-use-mcp',
      '@ant/computer-use-swift',
      '@aws-sdk/client-bedrock',
      '@aws-sdk/client-sts',
      '@aws-sdk/credential-providers',
      '@azure/identity',
      'cacache',
      'cli-highlight',
      'fflate',
      'plist',
      'sharp',
      'turndown',
      'yaml',
    ]
    for (const pkg of privatePackages) {
      const escapedPkg = pkg.replace(/[-[\]/{}()*+?.\\^$|]/g, '\\$&')
      builder.onResolve({ filter: new RegExp(`^${escapedPkg}(/.*)?$`) }, () => ({ path: runtimeStubPath }))
    }
  },
}

/**
 * Plugin: redirect 'react/compiler-runtime' to real implementation.
 * tsconfig path maps it to a .d.ts stub, but Bun needs the real JS module.
 */
const reactCompilerRuntimePlugin: BunPlugin = {
  name: 'react-compiler-runtime',
  setup(builder) {
    builder.onResolve({ filter: /^react\/compiler-runtime$/ }, () => {
      return {
        path: resolve(import.meta.dir, 'node_modules/react/compiler-runtime.js'),
      }
    })
  },
}

/**
 * Plugin: redirect 'diff' to real implementation (tsconfig path maps it to @types/diff .d.ts).
 */
const diffShimPlugin: BunPlugin = {
  name: 'diff-real-module',
  setup(builder) {
    builder.onResolve({ filter: /^diff$/ }, () => {
      return {
        path: resolve(import.meta.dir, 'node_modules/diff/lib/index.js'),
      }
    })
  },
}

/**
 * Plugin: handle text/markdown file imports as string exports.
 */
const textFilePlugin: BunPlugin = {
  name: 'text-files',
  setup(builder) {
    builder.onLoad({ filter: /\.(txt|md)$/ }, async (args) => {
      const text = await Bun.file(args.path).text().catch(() => '')
      return {
        contents: `export default ${JSON.stringify(text)}`,
        loader: 'js',
      }
    })
  },
}

const result = await build({
  entrypoints: [`${srcDir}/entrypoints/cli.tsx`],
  outdir: resolve(import.meta.dir, 'dist'),
  naming: 'cli.js',
  target: 'node',
  format: 'esm',
  minify: false,
  sourcemap: 'external',
  define: {
    // Bun build-time macro constants
    'MACRO.VERSION': JSON.stringify('2.1.88'),
    'MACRO.BUILD_TIME': JSON.stringify(new Date().toISOString()),
    'MACRO.PACKAGE_URL': JSON.stringify('https://www.npmjs.com/package/@anthropic-ai/claude-code'),
    'MACRO.NATIVE_PACKAGE_URL': JSON.stringify(''),
    'MACRO.FEEDBACK_CHANNEL': JSON.stringify(''),
    // Ensure typeof MACRO checks work - define MACRO as a global object
    'MACRO': JSON.stringify({ VERSION: '2.1.88', PACKAGE_URL: 'https://www.npmjs.com/package/@anthropic-ai/claude-code', NATIVE_PACKAGE_URL: '', FEEDBACK_CHANNEL: '' }),
    // ANT-only globals - no-op stubs
    'HOOK_TIMING_DISPLAY_THRESHOLD_MS': '1000',
  },
  external: [
    // Optional sharp image processing (platform-specific)
    '@img/sharp-darwin-arm64',
    '@img/sharp-darwin-x64',
    '@img/sharp-linux-arm64',
    '@img/sharp-linux-x64',
    '@img/sharp-linuxmusl-arm64',
    '@img/sharp-linuxmusl-x64',
    '@img/sharp-win32-arm64',
    '@img/sharp-win32-x64',
  ],
  plugins: [
    privatePackageStubPlugin,
    bunBundleShimPlugin,
    reactCompilerRuntimePlugin,
    diffShimPlugin,
    textFilePlugin,
  ],
})

if (result.success) {
  console.log('✅ Build succeeded!')
  console.log(`📦 Output: dist/cli.js`)
  console.log(`   Run with: node dist/cli.js`)
} else {
  console.error('❌ Build failed:')
  for (const msg of result.logs) {
    console.error(msg)
  }
  process.exit(1)
}
