# monaco-editor-vue2 AI 协作入口

本文件是后续 AI 进入 `monaco-editor-vue2` 时的入口与规则索引。长期执行规则、架构边界与文档归属说明放在 `.agents/`；`docs/` 是面向用户的 **VitePress 中英双语对外文档站**（拥有独立的 `docs/package.json`），不是临时材料目录。

## 先读什么

开始实现、排障或文档更新前，按任务范围读取：

1. `.agents/core/project-overview.md`：项目定位、组件/补全架构、公共 API、构建与 API Extractor 声明打包、以及 `docs/` 归属规则。
2. `.agents/core/decision-gates.md`：直接可做 vs 必须先确认、精简优先规则、极简代码洁癖规则与规则沉淀流程。
3. `.agents/core/verification.md`：真实脚本命令、pnpm 11 store 依赖安装提示、按风险分级的验证路径与手工回归清单。
4. `.agents/standards/git-contribution-hygiene.md`：提交身份、Merge commit 合并规则、AI 协作者尾注禁令、Husky 现状与推送通道。
5. 涉及用法或对外 API 变更时，对照 `README.md`、`README.zh-CN.md`、`docs/guide/` 与 `docs/zh-CN/guide/`；执行命令前核对 `package.json` 的实际 scripts。

## 规则索引

- [project-overview.md](.agents/core/project-overview.md)：项目定位、目录地图、Vue 2.7 组件生命周期、SQL 补全引擎、公开 API、构建产物与文档归属规则。
- [decision-gates.md](.agents/core/decision-gates.md)：决策门槛、规则沉淀模板、精简优先规则与极简代码洁癖规则。
- [verification.md](.agents/core/verification.md)：开发、Rollup + API Extractor 构建、类型检查、lint、格式化、Vitest 单测与 VitePress 文档构建清单。
- [git-contribution-hygiene.md](.agents/standards/git-contribution-hygiene.md)：Git 提交身份、禁止 AI 协作者尾注、合入 `master` 使用 Merge commit 与 HTTPS/SSH 推送回退。

## 项目事实

- 定位为面向 SQL 编辑的 Vue 2.7 Monaco Editor 组件库（包名 `monaco-editor-vue2`）。
- 关联姊妹仓库（Vue 3 版）：本机路径 `/Users/opera/Documents/my-repositories/monaco-editor-vue3`（npm 包名 `vue3-monaco-editor`）；改动 SQL 补全语义、Props 或事件契约时可对照参考。
- 技术栈：Vue 2.7（peer `^2.7.7`）、Monaco Editor（peer `0.27.0`）、TypeScript `5.6`、Rollup `4` + `@microsoft/api-extractor` `7`、Vite `5`（本地 Demo，`@vitejs/plugin-vue2`）、Vitest `3`（纯 Node stub 单测）、VitePress `1`（对外文档站，部署至 GitHub Pages，`base: '/monaco-editor-vue2/'`）。
- 包管理器：`pnpm`（根目录与 `docs/` 通过 `pnpm-workspace.yaml` 关联）。注意：当前 `node_modules` 由 pnpm 11 store 安装，如需新增依赖请使用 `npx pnpm@11 add -D <pkg>`（详见 `verification.md`）。
- 风格约定：Prettier **有分号**、单引号（`.prettierrc.json` 为 `semi: true, singleQuote: true`，与 Vue 3 仓不同）。
- 核心约束：`vue` 和 `monaco-editor` 是 peer dependencies 与 Rollup externals，不得打入库产物；Monaco worker 和静态资源配置由宿主应用负责，变更文档时保持提示清晰。

## 默认工作方式

1. 定位任务属于 Vue 2 组件生命周期、SQL 补全引擎、类型导出、构建/API Extractor 配置、本地 Demo 还是 VitePress 对外文档站。
2. 阅读真实入口与调用链（`index.ts` → `monaco-editor-vue2.vue` → `snippets.ts` / `types.ts`），不只按文件名猜测。
3. 核对上下游边界：公开 Props / Emits / Ref 方法 / 类型声明、peer external 配置、`docs/` 中英文文档及 `tests/stubs/`。
4. 写新代码前先用 `rg` 查重，优先复用现有工具、补全规则或类型定义。
5. 对照 `.agents/core/decision-gates.md` 判断哪些改动可以直接做、哪些必须先提示用户确认。
6. 保持现有分层：Vue 2 生命周期与 Monaco 封装留在 `monaco-editor-vue2.vue`，SQL 解析与补全留在 `snippets.ts`，公共导出与插件安装留在 `index.ts`。
7. 做最小必要修改，不顺手重构无关模块或格式化无关文件。
8. 按 `.agents/core/verification.md` 执行最小充分验证，如实说明未验证项。
9. 未获用户明确授权不提交、不推送、不合并或改写 Git 历史；授权提交不等于授权推送。

## 代码取舍

- **防过度防御**：几乎不会发生的边界或并发问题，先讲清概率并经用户确认后再加，严禁为“理论上更稳”私自膨胀代码。
- **入口单次校验**：外部数据（组件 Props、补全元数据 `databaseOptions`、SQL 文本与宿主配置等）只在边界校验或归一化一次，内部靠 TypeScript 类型系统流转，禁止层层重复判断。
- **拒绝提前抽象**：单次使用的逻辑就近内联（至少 2 个长期真实调用方或隔离明确复杂性才抽公共模块），禁止无边界价值的换名/透传包装。
- **控制复杂度**：非必要不用 `try/catch`（禁止 `throw` + 紧邻 `catch` 当局部控制流），能单函数清晰搞定的别硬拆；语义不同路径保持分开，不硬合带开关的函数。
- **严格类型与减法优先**：TS/JS 禁写 `any`（外部/错误边界若遇到 `unknown`，收窄后消费）；改完默认追求相关代码变少，变多时必须是新的真实业务行为。

## 不要碰的内容

默认不要手动编辑生成物、缓存或依赖目录：

- `dist/`（Rollup 每次构建会删除并重建）
- `temp/`（API Extractor 临时声明目录，构建结束自动删除）
- `types/monaco-editor-vue2.d.ts`（构建生成，不是源码真相）
- `docs/.vitepress/dist/` 与 `docs/.vitepress/cache/`
- `node_modules/`、`docs/node_modules/`、`.pnpm-store/`
- `.husky/_/`

凭据保护红线：严禁在仓库源码、文档、示例或 commit message 中写入任何明文密钥、npm token 或个人令牌。

## 交付要求

每次交付至少说明：

- 改了什么。
- 为什么这么改。
- 做了哪些验证。
- 没有验证什么或还依赖哪些外部环境（如浏览器人工交互验证、宿主 Monaco worker 配置）。

发现值得沉淀的新规则时，按 `.agents/core/decision-gates.md` 中的标准模板提出建议。
