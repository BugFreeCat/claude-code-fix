# claude-code-sourcemap

[![linux.do](https://img.shields.io/badge/linux.do-huo0-blue?logo=linux&logoColor=white)](https://linux.do)

> [!WARNING]
> This repository is **unofficial** and is reconstructed from the public npm package and source map analysis, **for research purposes only**.
> It does **not** represent the original internal development repository structure.
>
> 本仓库为**非官方**整理版，基于公开 npm 发布包与 source map 分析还原，**仅供研究使用**。
> **不代表**官方原始内部开发仓库结构。
> 一切基于L站"飘然与我同"的情报提供

## 概述

本仓库通过 npm 发布包（`@anthropic-ai/claude-code`）内附带的 source map（`cli.js.map`）还原的 TypeScript 源码，版本为 `2.1.88`。

## 来源

- npm 包：[@anthropic-ai/claude-code](https://www.npmjs.com/package/@anthropic-ai/claude-code)
- 还原版本：`2.1.88`
- 还原文件数：**4756 个**（含 1884 个 `.ts`/`.tsx` 源文件）
- 还原方式：提取 `cli.js.map` 中的 `sourcesContent` 字段

## 目录结构

```
restored-src/src/
├── entrypoints/          # CLI 启动入口
├── main.tsx              # 主逻辑入口
├── tools/                # 工具实现（Bash、FileEdit、Grep、MCP 等 30+ 个）
├── commands/             # 命令实现（commit、review、config 等 40+ 个）
├── services/             # API、MCP、分析等服务
├── utils/                # 工具函数（git、model、auth、env 等）
├── context/              # React Context
├── coordinator/          # 多 Agent 协调模式
├── assistant/            # 助手模式（KAIROS）
├── buddy/                # AI 伴侣 UI
├── remote/               # 远程会话
├── plugins/              # 插件系统
├── skills/               # 技能系统
├── voice/                # 语音交互
└── vim/                  # Vim 模式
```

---

## 从源码构建并运行

### 环境要求

| 工具 | 版本要求 | 说明 |
|------|----------|------|
| [Node.js](https://nodejs.org) | >= 18.0.0 | 运行时 |
| [Bun](https://bun.sh) | >= 1.1.0 | 构建工具（替代 webpack/esbuild） |
| ANTHROPIC_API_KEY | — | Anthropic API 密钥 |

### 第一步：安装 Bun

```bash
# macOS / Linux
curl -fsSL https://bun.sh/install | bash

# 验证安装
bun --version
```

### 第二步：克隆仓库并安装依赖

```bash
git clone https://github.com/ChinaSiro/claude-code-sourcemap.git
cd claude-code-sourcemap/restored-src

# 安装依赖（使用 npm，确保 commander 版本正确）
npm install
npm install commander@12 --no-save
```

### 第三步：构建

```bash
bun run build.ts
```

构建成功后会输出：
```
✅ Build succeeded!
📦 Output: dist/cli.js
   Run with: node dist/cli.js
```

构建脚本会自动处理以下内容：
- `bun:bundle` 的 `feature()` API shim（所有内部 flag 默认关闭）
- Anthropic 私有包的运行时 stub（`sandbox-runtime`、`computer-use-mcp` 等）
- `.md`/`.txt` 文件导入
- 构建时常量注入（`MACRO.VERSION` 等）

### 第四步：复制 ripgrep 二进制（可选，用于代码搜索功能）

ripgrep 是 Claude Code 的代码搜索后端，需要手动放置：

```bash
# 从原始 npm 包复制（如果你有 package/ 目录）
mkdir -p dist/vendor/ripgrep
cp -r ../package/vendor/ripgrep/ dist/vendor/ripgrep/

# 或从系统安装 ripgrep 后创建软链接（macOS）
brew install ripgrep
mkdir -p dist/vendor/ripgrep/arm64-darwin
ln -s $(which rg) dist/vendor/ripgrep/arm64-darwin/rg
```

### 第五步：运行

```bash
# 设置 API Key 后运行
ANTHROPIC_API_KEY=sk-ant-xxxx node dist/cli.js

# 查看版本
node dist/cli.js --version
# 输出：2.1.88 (Claude Code)

# 查看帮助
node dist/cli.js --help

# 非交互式模式（适合管道使用）
ANTHROPIC_API_KEY=sk-ant-xxxx node dist/cli.js -p "帮我解释一下这段代码"

# 指定输出格式
ANTHROPIC_API_KEY=sk-ant-xxxx node dist/cli.js -p "hello" --output-format json
```

---

## 类型检查（不执行构建）

```bash
cd restored-src
npx tsc --noEmit
```

---

## 技术说明

### 构建关键处理

原版 Claude Code 使用 **Bun** 进行打包，代码中使用了 Bun 专有 API：

```ts
import { feature } from 'bun:bundle'  // Bun 构建时 dead-code elimination
const MACRO.VERSION  // Bun 构建时内联常量
```

本项目的 `build.ts` 通过以下方式兼容：

| 问题 | 解决方式 |
|------|----------|
| `bun:bundle` feature() | 用 onResolve plugin 重定向到返回 `false` 的 shim |
| 私有 Anthropic 包 | 创建 no-op 运行时 stub（`src/shims/runtime-stubs.js`） |
| napi 原生插件 | 创建空实现 stub（color-diff、modifiers 等） |
| `MACRO.*` 常量 | 通过 `define` 选项在构建时内联 |
| `react/compiler-runtime` | onResolve 重定向到真实实现 |
| `@types/diff` 类型冲突 | onResolve 重定向到真实 JS 实现 |

### 不可用功能

以下功能依赖 Anthropic 内部私有包，在社区构建中以空实现代替：

- 沙箱隔离（`@anthropic-ai/sandbox-runtime`）
- Computer Use / 截图（`@ant/computer-use-mcp`）
- Chrome 扩展集成（`@ant/claude-for-chrome-mcp`）
- 语音输入（`audio-capture-napi`）

---

## 声明

- 源码版权归 [Anthropic](https://www.anthropic.com) 所有
- 本仓库仅用于技术研究与学习，请勿用于商业用途
- 如有侵权，请联系删除
