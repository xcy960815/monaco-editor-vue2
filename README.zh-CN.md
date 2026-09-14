# monaco-editor-vue2

[![npm version](https://img.shields.io/npm/v/monaco-editor-vue2.svg)](https://www.npmjs.com/package/monaco-editor-vue2)
[![npm downloads](https://img.shields.io/npm/dm/monaco-editor-vue2.svg)](https://www.npmjs.com/package/monaco-editor-vue2)
[![CI build](https://img.shields.io/github/actions/workflow/status/xcy960815/monaco-editor-vue2/deploy-docs.yml?branch=master&label=build)](https://github.com/xcy960815/monaco-editor-vue2/actions/workflows/deploy-docs.yml)
[![license](https://img.shields.io/npm/l/monaco-editor-vue2.svg)](LICENSE)

一个面向 Vue 2 的 Monaco Editor 组件封装，专注 SQL 编辑场景，内置关键字、数据库、表、字段和表别名补全能力。

- [在线文档](https://xcy960815.github.io/monaco-editor-vue2/zh-CN/)
- [English Docs](https://xcy960815.github.io/monaco-editor-vue2/)
- [Demo 示例](https://xcy960815.github.io/monaco-editor-vue2/zh-CN/guide/demo.html)
- [English Demo](https://xcy960815.github.io/monaco-editor-vue2/guide/demo.html)

## 特性

- 支持 Vue 2 插件式全局安装，也支持具名组件导入。
- 基于 Monaco Editor 提供 SQL 补全。
- 支持自定义关键字补全。
- 支持数据库、表、字段元数据补全。
- 支持常见 `from`、`join` SQL 片段中的表别名字段补全。
- 支持百分比宽高，并在父容器尺寸变化后自动重新布局。
- 支持通过组件 ref 插入、获取和替换编辑器文本。
- 对外 TypeScript 声明不包含 `any`。
- Rollup 输出 ES、UMD、压缩 UMD 和 CSS 产物。

## 安装

```bash
pnpm add monaco-editor-vue2 monaco-editor
```

`vue@^2.7.7` 和 `monaco-editor@0.27.0` 是 peer dependencies，需要由你的业务项目提供。

## 全局注册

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

## 局部注册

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
            tableComment: '用户表',
            fieldOptions: [
              {
                fieldName: 'id',
                fieldType: 'bigint',
                fieldComment: '主键',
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

| 名称                 | 类型                                          | 默认值 | 说明                                                    |
| -------------------- | --------------------------------------------- | ------ | ------------------------------------------------------- |
| `value`              | `string`                                      | `''`   | 编辑器内容，支持 `v-model`。                            |
| `triggerCharacters`  | `string[]`                                    | `[]`   | 额外的补全触发字符。                                    |
| `customKeywords`     | `string[]`                                    | `[]`   | 自定义 SQL 关键字。                                     |
| `databaseOptions`    | `DatabaseOption[]`                            | `[]`   | 数据库、表、字段元数据，用于 SQL 补全。                 |
| `width`              | `number \| string`                            | `0`    | 编辑器宽度，支持像素和百分比，为 `0` 时使用父容器宽度。 |
| `height`             | `number \| string`                            | `100`  | 编辑器高度，支持像素和百分比。                          |
| `monacoEditorOption` | `editor.IStandaloneEditorConstructionOptions` | `{}`   | 原生 Monaco Editor 配置，会与默认配置合并。             |
| `monacoEditorTheme`  | `'vs' \| 'vs-dark' \| 'hc-black'`             | `'vs'` | Monaco 主题。                                           |

### Events

| 名称               | 参数                                  | 说明                           |
| ------------------ | ------------------------------------- | ------------------------------ |
| `update:value`     | `string`                              | 编辑器内容变化时触发。         |
| `editor-ready`     | `editor.IStandaloneCodeEditor`        | 编辑器实例创建完成后触发一次。 |
| `focus`            | -                                     | 编辑器获得焦点时触发。         |
| `blur`             | -                                     | 编辑器失去焦点时触发。         |
| `cursor-change`    | `editor.ICursorPositionChangedEvent`  | 光标位置变化时触发。           |
| `selection-change` | `editor.ICursorSelectionChangedEvent` | 选区变化时触发。               |

### Methods

通过组件 ref 调用。

| 名称                  | 参数           | 返回值                                 | 说明                                              |
| --------------------- | -------------- | -------------------------------------- | ------------------------------------------------- |
| `resetEditor`         | -              | `void`                                 | 清空编辑器内容。                                  |
| `insertText`          | `text: string` | `void`                                 | 在当前光标处插入文本。                            |
| `getSelectedText`     | -              | `string`                               | 获取当前选中文本。                                |
| `replaceSelectedText` | `text: string` | `boolean`                              | 替换当前选中文本。                                |
| `replaceText`         | `text: string` | `void`                                 | 替换编辑器全部内容。                              |
| `getEditor`           | -              | `editor.IStandaloneCodeEditor \| null` | 获取原生 Monaco 编辑器实例，未初始化时为 `null`。 |

### 类型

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

## Monaco 配置

这个包负责封装 Monaco Editor 组件，但 Monaco worker 和静态资源仍然需要由业务项目按自己的构建工具配置。生产环境使用前，请先确认你的项目已经正确处理 Monaco worker。

## 开发

```bash
pnpm install
pnpm dev
pnpm check
pnpm test
pnpm lint
pnpm build
pnpm docs:dev
```

## 构建产物

```text
dist/monaco-editor-vue2.es.js
dist/monaco-editor-vue2.umd.js
dist/monaco-editor-vue2.umd.min.js
dist/monaco-editor-vue2.css
types/monaco-editor-vue2.d.ts
```

## 许可证

MIT
