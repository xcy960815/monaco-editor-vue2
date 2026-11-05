# monaco-editor-vue2

[![npm](https://img.shields.io/npm/v/monaco-editor-vue2.svg)](https://www.npmjs.com/package/monaco-editor-vue2)
[![License](https://img.shields.io/npm/l/monaco-editor-vue2.svg)](https://github.com/xcy960815/monaco-editor-vue2)
[![npm](https://img.shields.io/npm/dm/monaco-editor-vue2.svg)](https://github.com/xcy960815/monaco-editor-vue2)
[![CI](https://img.shields.io/badge/CI-passing-brightgreen.svg)](https://github.com/xcy960815/monaco-editor-vue2/actions)
[![GitHub issues](https://img.shields.io/github/issues/xcy960815/monaco-editor-vue2.svg)](https://github.com/xcy960815/monaco-editor-vue2/issues)
[![GitHub stars](https://img.shields.io/github/stars/xcy960815/monaco-editor-vue2.svg?style=social&label=Stars)](https://github.com/xcy960815/monaco-editor-vue2)
[![GitHub forks](https://img.shields.io/github/forks/xcy960815/monaco-editor-vue2.svg?style=social&label=Fork)](https://github.com/xcy960815/monaco-editor-vue2)

- Documentation: [https://xcy960815.github.io/monaco-editor-vue2/](https://xcy960815.github.io/monaco-editor-vue2/)
- Online Demo: [https://xcy960815.github.io/monaco-editor-vue2/guide/demo.html](https://xcy960815.github.io/monaco-editor-vue2/guide/demo.html)
- 中文说明：[README.zh-CN.md](./README.zh-CN.md)

`monaco-editor-vue2` is a Vue 2 component around Monaco Editor for SQL editing.

Completion covers SQL keywords, custom keywords, and the databases, tables, and fields you pass in. `from` and `join` aliases can complete that table's fields. `vue@^2.7.7` and `monaco-editor@0.27.0` are peer dependencies.

## Features

- Global plugin install, or a named component import
- `v-model` for the editor text
- SQL, database, table, field, and alias completion
- Width and height in pixels or percentages
- Ref methods for insert, selection, and full replacement
- TypeScript declarations included

## Installation

```bash
npm install monaco-editor-vue2 monaco-editor@0.27.0 -S
```

```bash
pnpm add monaco-editor-vue2 monaco-editor@0.27.0
```

## Quick Start

```ts
import Vue from 'vue';
import MonacoEditorVue2 from 'monaco-editor-vue2';
import 'monaco-editor-vue2/style.css';

Vue.use(MonacoEditorVue2);
```

```vue
<template>
  <monaco-editor-vue2
    v-model="sql"
    :height="360"
    :database-options="databaseOptions"
    monaco-editor-theme="vs-dark"
  />
</template>

<script>
export default {
  data() {
    return {
      sql: 'select * from users',
      databaseOptions: [],
    }
  },
}
</script>
```

The stylesheet is a separate file. Import `monaco-editor-vue2/style.css`, or the editor has no layout.

A local import uses the named export `MonacoEditorVue2` from the same package.

## CDN / UMD Example

Load Vue 2 first, then a build that assigns Monaco to the global `monaco`. The UMD global is `MonacoEditorVue2`. The plugin is the default export.

```html
<link
  rel="stylesheet"
  href="https://unpkg.com/monaco-editor-vue2/dist/monaco-editor-vue2.css"
/>
<script src="https://unpkg.com/vue@2/dist/vue.js"></script>
<script src="https://unpkg.com/monaco-editor-vue2/dist/monaco-editor-vue2.umd.min.js"></script>
<script>
  Vue.use(MonacoEditorVue2.default)
</script>
```

The component tag is `monaco-editor-vue2`. The named component is `MonacoEditorVue2.MonacoEditorVue2`.

## API

### Props

| Name                 | Type                                          | Default | Description                                              |
| -------------------- | --------------------------------------------- | ------- | -------------------------------------------------------- |
| `value`              | `string`                                      | `''`    | Editor text. This is the `v-model` value.                |
| `triggerCharacters`  | `string[]`                                    | `[]`    | Extra characters that open completion.                   |
| `customKeywords`     | `string[]`                                    | `[]`    | Extra SQL keywords.                                      |
| `databaseOptions`    | `DatabaseOption[]`                            | `[]`    | Databases, tables, and fields used for completion.       |
| `width`              | `number \| string`                            | `0`     | Pixels or a percentage. `0` uses the parent width.       |
| `height`             | `number \| string`                            | `100`   | Pixels or a percentage.                                  |
| `monacoEditorOption` | `editor.IStandaloneEditorConstructionOptions` | `{}`    | Native Monaco options, merged over the defaults.        |
| `monacoEditorTheme`  | `'vs' \| 'vs-dark' \| 'hc-black'`             | `'vs'`  | Monaco theme.                                            |

### Events

| Name               | Payload                               | Description                    |
| ------------------ | ------------------------------------- | ------------------------------ |
| `update:value`     | `string`                              | Editor text changed.           |
| `editor-ready`     | `editor.IStandaloneCodeEditor`        | Fired once the editor exists.  |
| `focus`            | —                                     | Editor focused.                |
| `blur`             | —                                     | Editor blurred.                |
| `cursor-change`    | `editor.ICursorPositionChangedEvent`  | Cursor moved.                  |
| `selection-change` | `editor.ICursorSelectionChangedEvent` | Selection changed.             |

### Methods

Call these on the component ref.

| Name                  | Returns                                | Description                          |
| --------------------- | -------------------------------------- | ------------------------------------ |
| `resetEditor`         | `void`                                 | Clears the text.                     |
| `insertText`          | `void`                                 | Inserts text at the cursor.          |
| `getSelectedText`     | `string`                               | Returns the selection.               |
| `replaceSelectedText` | `boolean`                              | Replaces the selection.              |
| `replaceText`         | `void`                                 | Replaces the whole document.         |
| `getEditor`           | `editor.IStandaloneCodeEditor \| null` | Raw Monaco instance, or `null`.      |

## Notes

- Space and `.` already open completion. `triggerCharacters` adds more.
- `databaseOptions` is the completion catalog. Each field needs `databaseName` and `tableName` so alias completion can find it.
- `width: 0` reads the parent width. A percentage width relayouts when that parent changes size.
- `monacoEditorOption` overrides the component defaults when the same key is set.
- Monaco workers still come from `monaco-editor`. This package does not bundle the editor itself.

## Build Artifacts

The published package currently includes:

- `dist/monaco-editor-vue2.es.js`: ESM build
- `dist/monaco-editor-vue2.umd.js`: UMD build
- `dist/monaco-editor-vue2.umd.min.js`: minified UMD build
- `dist/monaco-editor-vue2.css`: stylesheet
- `types/monaco-editor-vue2.d.ts`: TypeScript declarations

## Development

```bash
pnpm install
pnpm run dev
pnpm run check
pnpm run test
pnpm run build
```

## Project Structure

- `src/components/monaco-editor-vue2.vue`: editor component
- `src/components/index.ts`: library entry
- `rollup.config.js`: library build
- `vite.config.ts`: demo app

## License

[MIT](./LICENSE)
