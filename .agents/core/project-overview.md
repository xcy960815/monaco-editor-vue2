# 项目概览与架构边界

## 项目定位与包形态

`monaco-editor-vue2` 是面向 SQL 编辑的 Vue 2.7 组件库，封装 Monaco Editor 并提供内置 SQL 关键字、自定义关键字、库/表/字段以及基于 `from` / `join` 子句的常见表别名补全。

`package.json` 关键字段：

- 包名：`monaco-editor-vue2`
- 运行时 peers：`vue@^2.7.7`、`monaco-editor@0.27.0`
- 默认导出：包含 `install(Vue)` 的 Vue 插件对象（全局注册名 `<monaco-editor-vue2>`）
- 具名导出：`MonacoEditorVue2`
- 公共类型：`DatabaseOption`、`TableOption`、`FieldOption`、`ThemeType`
- 发布文件（`files`）：`dist`、`types`、`README.md`、`README.zh-CN.md`、`LICENSE`
- 产物入口：`dist/monaco-editor-vue2.umd.js`（`main`）、`dist/monaco-editor-vue2.es.js`（`module`）、`dist/monaco-editor-vue2.css`（`style` 及 `./style.css` 导出）、`types/monaco-editor-vue2.d.ts`（`types`）

关联姊妹仓库：Vue 3 版本位于本机 `/Users/opera/Documents/my-repositories/monaco-editor-vue3`。

## 目录地图

- `src/components/`：组件库源码。
  - `index.ts`：包入口、插件 `install`、具名组件导出与公共类型重导出。
  - `monaco-editor-vue2.vue`：Vue 2.7 SFC，管理 Props、Monaco 生命周期、`v-model`、事件、样式自适应与补全注册。
  - `snippets.ts`：`SqlSnippets` SQL 补全引擎。
  - `types.ts`：公共与内部类型定义。
- `src/App.vue`、`src/main.ts`、`src/style.css`、`index.html`：本地 Vite Demo（`vite.config.mts` 将 `monaco-editor-vue2` alias 到 `src/components/index.ts`，直接调试源码）。
- `tests/`：Vitest 单元测试（`tests/snippets.spec.ts` 与 `tests/stubs/`）。
- `docs/`：**VitePress 中英双语对外文档站**（含独立 `docs/package.json` 与 `docs/.vitepress/config.mts`，见下方「文档归属规则」）。
- `rollup.config.js`：库打包配置，构建开始会删除并重建 `dist/`、`temp/` 与 `types/`。
- `api-extractor.json`：将 `temp/components/index.d.ts` 汇总为 `types/monaco-editor-vue2.d.ts`。
- `.github/workflows/deploy-docs.yml`：`master` 推送后使用 Node 20 + pnpm 10 构建并部署 GitHub Pages 文档站。

## 架构与数据流

1. 消费方传入 `value`、`customKeywords`、`triggerCharacters`、`databaseOptions`、尺寸、主题及原生 `monacoEditorOption`。
2. `monaco-editor-vue2.vue` 在 `mounted()` 的 `$nextTick` 后创建 Monaco 实例与 `SqlSnippets` 实例。
3. 使用 `languages.registerCompletionItemProvider('sql', ...)` 注册全局 SQL 补全，触发字符为 `[' ', '.', ...triggerCharacters]`。
4. Monaco 调用 `provideCompletionItems(model, position)`，`SqlSnippets` 结合光标上下文与正则解析的 `from` / `join` 别名返回库/表/字段/关键字建议。
5. 内容变化触发 `update:value`（`model: { prop: 'value', event: 'update:value' }`），其余事件包括 `editor-ready`、`focus`、`blur`、`cursor-change`、`selection-change`。
6. `width` / `height` 变化或父容器 resize 时重新布局；`monacoEditorTheme` 变化时更新主题。

### 公共 API（`src/components/monaco-editor-vue2.vue`）

Props：

- `value: string`
- `triggerCharacters: string[]`
- `customKeywords: string[]`
- `databaseOptions: DatabaseOption[]`
- `width: number | string`
- `height: number | string`
- `monacoEditorOption: editor.IStandaloneEditorConstructionOptions`
- `monacoEditorTheme: 'vs' | 'vs-dark' | 'hc-black'`

事件：`update:value`、`editor-ready`、`focus`、`blur`、`cursor-change`、`selection-change`。

Ref 方法：`getEditor()`、`resetEditor()`、`insertText(text: string)`、`getSelectedText()`、`replaceSelectedText(text: string)`、`replaceText(text: string)`。

### 补全行为

- `from`、`join` 及逗号分隔表位置：优先提示数据库名。
- `databaseName.`：返回该库下的表。
- `select`、`where`、`group by`、`order by`、`and`、`or`、`having`、`distinct`、`on` 等子句：优先提示字段。
- 默认兜底：库、表与关键字。
- 别名解析基于正则，覆盖常见的 `from table alias`、`from table as alias` 与 `join table alias on`。

## 构建与声明打包

`pnpm build` 依次执行：

1. `rollup -c`：产出 `dist/monaco-editor-vue2.es.js`、`dist/monaco-editor-vue2.umd.js`、`dist/monaco-editor-vue2.umd.min.js`、`dist/monaco-editor-vue2.css`
2. `tsc -p tsconfig.rollup.json --emitDeclarationOnly`：输出临时声明到 `temp/`
3. `api-extractor run`：合并输出 `types/monaco-editor-vue2.d.ts`
4. `rm -rf ./temp`

external：`vue`（UMD 全局名 `Vue`）、`monaco-editor`（`monaco`）及 `monaco-editor/esm/vs/basic-languages/sql/sql.js`。

## 扩展点与注意区

- 新增 Props / 方法 / 事件：修改 `monaco-editor-vue2.vue`，更新 `README`、`docs/` 并运行 `pnpm build` 更新声明。
- 扩展补全逻辑：在 `SqlSnippets.provideCompletionItems` 及辅助方法中调整；别名解析为正则，改前先补回归用例。
- `monacoEditorOption` 覆盖默认选项，但 `value` 与 `monacoEditorTheme` 最终以 Props 为准。
- SQL 补全提供器是全局注册在 Monaco `sql` 语言上的，注意多实例与销毁时的释放。
- `setMonacoEditorStyle()` 假设编辑器 DOM 与父元素存在。
- 宿主应用仍需自行配置 Monaco worker 与静态资源。

## 文档归属规则

本项目明确区分 `.agents/` 与 `docs/` 两类目录：

- **`.agents/`**：长期有效的 AI 协作规则、架构边界、验证清单与 Git 规范，以“执行时需要知道什么”为中心，结论优先。
- **`docs/`**：**VitePress 中英双语对外文档站**，属于面向外部使用者的正式源码资产（独立 `docs/package.json`，配置 `docs/.vitepress/config.mts`，`base: '/monaco-editor-vue2/'`，由 `.github/workflows/deploy-docs.yml` 部署至 GitHub Pages），**绝不是临时草稿或归档目录**。
  - 英文站点：`docs/index.md`、`docs/guide/*.md`
  - 中文站点：`docs/zh-CN/index.md`、`docs/zh-CN/guide/*.md`
  - 公共 API、Props、事件或示例变动时，同步更新 `README.md`、`README.zh-CN.md` 及中英文 `docs/` 页面。
- **生成物目录**：`docs/.vitepress/dist/` 与 `docs/.vitepress/cache/` 为 VitePress 构建产物/缓存，禁止手工编辑。
- 阶段性调试草稿不要混入 `docs/`。
