# claude-code-sourcemap 编译问题 TodoList

> 工程版本：`@anthropic-ai/claude-code@2.1.88`（sourcemap 反编译恢复）
> 编译命令：`npm run build`（`tsc --noEmit`）
> 统计结果：**共 694 个 TypeScript 类型错误，涉及 200 个源文件**

---

## 一、高优先级 — 内部私有符号缺失（需补类型声明）

- [ ] **95 处** `"external"` vs `"ant"` 比较无意义 — `BUILD_TYPE` 已硬编码为 `"external"`，所有 `"ant"` 分支为死代码，需清理或在 `stubs.d.ts` 中补充类型
- [ ] **7 处** `Cannot find name 'resolveAntModel'` — 内部函数缺失，需在 stubs 中声明
- [ ] **3 处** `Cannot find name 'GateOverridesWarning'` / `ExperimentEnrollmentNotice` — 内部组件缺失
- [ ] **若干处** `Cannot find name 'TungstenPill'` / `Gates` / `apiMetricsRef` / `computeTtftText` 等 — 内部变量/组件缺失

---

## 二、高优先级 — 联合类型窄化失败（`never` / `unknown` 类型问题）

- [ ] **36 处** `Property 'xxx' does not exist on type 'never'` — 类型守卫/判别联合类型推断为 `never`，需检查判别式
- [ ] **20 处** `Property 'sessionId' does not exist on type 'never'`
- [ ] **14 处** `Property 'type' does not exist on type 'unknown'`
- [ ] **9 处** `Property 'message'/'attachment' does not exist on type 'never'`

---

## 三、中优先级 — 依赖库版本不匹配

- [ ] **15 处** `diff` 库缺少 `StructuredPatchHunk` 导出 — 升级 `diff` 或补充类型声明
- [ ] **12 处** `Expected 2 arguments, but got 1` / `Expected 2 arguments, but got 3` — `react-reconciler` / `useSelect` API 变更
- [ ] **9 处** `No overload matches this call` — `qrcode` 的 `toString()` 参数类型不符
- [ ] **7 处** `This expression is not callable` — `ignore` 库导出类型不是函数，需降级或修改调用方式
- [ ] **1 处** `'react-reconciler/constants.js'` 缺少 `NoEventPriority` 导出

---

## 四、中优先级 — Node.js 类型版本问题

- [ ] **6 处** `Dirent<string>[]` 不可赋给 `Dirent<Buffer>[]` — `@types/node` 版本与代码假设不符，需调整版本或加类型断言
- [ ] **6 处** `Buffer<ArrayBufferLike>` 不可赋给 `string` — 同上

---

## 五、低优先级 — 判别式类型收窄不充分（`ok`/`valid`/`eligible` 模式）

- [ ] **5 处** `Property 'message' does not exist on type 'OrgValidationResult'` — 需在访问前先 `if (!result.valid)` 收窄
- [ ] **5 处** `Property 'error' does not exist on type 'InstallPluginResult'`
- [ ] **5 处** `Property 'error' does not exist on type 'BundleUploadResult'`
- [ ] **4 处** `Property 'errors' does not exist on type 'RemoteAgentPreconditionResult'`
- [ ] **3 处** `Property 'retryAfterMs' does not exist on type 'RequestResult'`

---

## 六、低优先级 — JSX 自定义元素类型缺失

- [ ] **8 处** `ink-box` / `ink-text` / `ink-link` / `ink-raw-ansi` 不在 `JSX.IntrinsicElements` 中 — 需在 ink 类型声明文件中补充这些自定义元素

---

## 核心结论

这些错误 90% 源于 sourcemap 反编译固有缺陷（内部符号丢失、类型被擦除为 `unknown`），不影响理解代码逻辑。若要让工程完整编译通过，需要逐项补全上述类型声明。
