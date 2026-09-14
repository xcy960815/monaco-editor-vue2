# monaco-editor-vue2

[![npm version](https://img.shields.io/npm/v/monaco-editor-vue2.svg)](https://www.npmjs.com/package/monaco-editor-vue2)
[![npm downloads](https://img.shields.io/npm/dm/monaco-editor-vue2.svg)](https://www.npmjs.com/package/monaco-editor-vue2)
[![CI build](https://img.shields.io/github/actions/workflow/status/xcy960815/monaco-editor-vue2/deploy-docs.yml?branch=master&label=build)](https://github.com/xcy960815/monaco-editor-vue2/actions/workflows/deploy-docs.yml)
[![license](https://img.shields.io/npm/l/monaco-editor-vue2.svg)](LICENSE)
[![GitHub issues](https://img.shields.io/github/issues/xcy960815/monaco-editor-vue2.svg)](https://github.com/xcy960815/monaco-editor-vue2/issues)
[![GitHub stars](https://img.shields.io/github/stars/xcy960815/monaco-editor-vue2.svg?style=social&label=Stars)](https://github.com/xcy960815/monaco-editor-vue2)
[![GitHub forks](https://img.shields.io/github/forks/xcy960815/monaco-editor-vue2.svg?style=social&label=Fork)](https://github.com/xcy960815/monaco-editor-vue2)

A Vue 2 component wrapper for Monaco Editor, focused on SQL editing with keyword, database, table, field and table-alias completion.

- [Online Docs](https://xcy960815.github.io/monaco-editor-vue2/)
- [中文文档](https://xcy960815.github.io/monaco-editor-vue2/zh-CN/)
- [Demo](https://xcy960815.github.io/monaco-editor-vue2/guide/demo.html)
- [中文 Demo](https://xcy960815.github.io/monaco-editor-vue2/zh-CN/guide/demo.html)

## Features

- Vue 2 plugin install and named component export.
- SQL completion powered by Monaco Editor.
- Custom keyword completion.
- Database, table and field metadata completion.
- Table alias field completion for common `from` and `join` SQL patterns.
- Percentage-based sizing with parent resize relayout.
- Ref methods for inserting, selecting and replacing editor text.
- TypeScript declarations without `any` in the public API.
- Rollup library output in ES, UMD, minified UMD and CSS files.

## Install

```bash
pnpm add monaco-editor-vue2 monaco-editor
```

`vue@^2.7.7` and `monaco-editor@0.27.0` are peer dependencies. Make sure your app already provides them.

## Global Registration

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
```

## Local Registration

```vue
<template>
  <MonacoEditorVue2
    v-model="sql"
    :height="360"
    :database-options="databaseOptions"
  />
</template>

<script lang="ts">
import Vue from 'vue';
import { MonacoEditorVue2 } from 'monaco-editor-vue2';
import type { DatabaseOption } from 'monaco-editor-vue2';
import 'monaco-editor-vue2/style.css';

export default Vue.extend({
  components: {
    MonacoEditorVue2,
  },
  data() {
    const databaseOptions: DatabaseOption[] = [
      {
        databaseName: 'demo',
        tableOptions: [
          {
            tableName: 'users',
            tableComment: 'User table',
            fieldOptions: [
              {
                fieldName: 'id',
                fieldType: 'bigint',
                fieldComment: 'Primary key',
                databaseName: 'demo',
                tableName: 'users',
              },
            ],
          },
        ],
      },
    ];

    return {
      sql: 'select * from users',
      databaseOptions,
    };
  },
});
</script>
```

## API

### Props

| Name                 | Type                                          | Default | Description                                                                       |
| -------------------- | --------------------------------------------- | ------- | --------------------------------------------------------------------------------- |
| `value`              | `string`                                      | `''`    | Editor value, used by `v-model`.                                                  |
| `triggerCharacters`  | `string[]`                                    | `[]`    | Extra characters that trigger completion.                                         |
| `customKeywords`     | `string[]`                                    | `[]`    | Extra SQL keywords to show in completion.                                         |
| `databaseOptions`    | `DatabaseOption[]`                            | `[]`    | Database, table and field metadata used by SQL completion.                        |
| `width`              | `number \| string`                            | `0`     | Editor width. Supports pixels and percentages. Uses parent width when set to `0`. |
| `height`             | `number \| string`                            | `100`   | Editor height. Supports pixels and percentages.                                   |
| `monacoEditorOption` | `editor.IStandaloneEditorConstructionOptions` | `{}`    | Native Monaco Editor options merged with defaults.                                |
| `monacoEditorTheme`  | `'vs' \| 'vs-dark' \| 'hc-black'`             | `'vs'`  | Monaco theme.                                                                     |

### Events

| Name               | Payload                               | Description                               |
| ------------------ | ------------------------------------- | ----------------------------------------- |
| `update:value`     | `string`                              | Emitted when editor content changes.      |
| `editor-ready`     | `editor.IStandaloneCodeEditor`        | Emitted once after the editor is created. |
| `focus`            | -                                     | Emitted when the editor gains focus.      |
| `blur`             | -                                     | Emitted when the editor loses focus.      |
| `cursor-change`    | `editor.ICursorPositionChangedEvent`  | Emitted when the cursor position changes. |
| `selection-change` | `editor.ICursorSelectionChangedEvent` | Emitted when the selection changes.       |

### Methods

Use these methods through a component ref.

| Name                  | Parameters     | Returns                                | Description                                   |
| --------------------- | -------------- | -------------------------------------- | --------------------------------------------- |
| `resetEditor`         | -              | `void`                                 | Clear the editor content.                     |
| `insertText`          | `text: string` | `void`                                 | Insert text at the current cursor.            |
| `getSelectedText`     | -              | `string`                               | Get the current selected text.                |
| `replaceSelectedText` | `text: string` | `boolean`                              | Replace the current selected text.            |
| `replaceText`         | `text: string` | `void`                                 | Replace the full editor content.              |
| `getEditor`           | -              | `editor.IStandaloneCodeEditor \| null` | Get the raw Monaco editor instance or `null`. |

### Types

```ts
export type FieldOption = {
  fieldName: string;
  fieldType: string;
  fieldComment: string;
  databaseName: string;
  tableName: string;
};

export type TableOption = {
  tableName: string;
  tableComment: string;
  fieldOptions: Array<FieldOption>;
};

export type DatabaseOption = {
  databaseName: string;
  tableOptions: Array<TableOption>;
};
```

## Monaco Setup

This package wraps Monaco Editor, but the host application is still responsible for Monaco worker and asset handling. Configure workers according to your bundler setup before using the component in production.

## Development

```bash
pnpm install
pnpm dev
pnpm check
pnpm test
pnpm lint
pnpm build
pnpm docs:dev
```

## Output

```text
dist/monaco-editor-vue2.es.js
dist/monaco-editor-vue2.umd.js
dist/monaco-editor-vue2.umd.min.js
dist/monaco-editor-vue2.css
types/monaco-editor-vue2.d.ts
```

## License

MIT
