# monaco-editor-vue2

[English README](./README.md)

- 文档地址：[https://xcy960815.github.io/monaco-editor-vue2/zh-CN/](https://xcy960815.github.io/monaco-editor-vue2/zh-CN/)
- 在线 Demo：[https://xcy960815.github.io/monaco-editor-vue2/zh-CN/guide/demo.html](https://xcy960815.github.io/monaco-editor-vue2/zh-CN/guide/demo.html)

`monaco-editor-vue2` 是包了一层 Monaco Editor 的 Vue 2 组件，用来编辑 SQL。

补全包括 SQL 关键字、自定义关键字，以及传入的库、表、字段。`from` 和 `join` 里的表别名可以补全那张表的字段。对等依赖是 `vue@^2.7.7` 和 `monaco-editor@0.27.0`。

## 功能特性

- 可以全局注册，也可以按组件引入
- 用 `v-model` 读写编辑器内容
- 支持库、表、字段和别名补全
- 宽高可以用像素或百分比
- 通过 ref 插入、替换和读取选区
- 内置 TypeScript 类型声明

## 安装

```bash
npm install monaco-editor-vue2 monaco-editor@0.27.0 -S
```

```bash
pnpm add monaco-editor-vue2 monaco-editor@0.27.0
```

## 快速开始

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

样式是单独的文件。要引入 `monaco-editor-vue2/style.css`，否则编辑器没有布局。

局部注册时，从同一个包引入具名导出 `MonacoEditorVue2`。

## CDN / UMD 用法

先加载 Vue 2，再加载一个把 Monaco 挂到全局 `monaco` 的构建。UMD 全局名是 `MonacoEditorVue2`。插件是默认导出。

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

组件标签是 `monaco-editor-vue2`。具名组件是 `MonacoEditorVue2.MonacoEditorVue2`。

## API

### Props

| 参数                 | 类型                                          | 默认值 | 说明                                      |
| -------------------- | --------------------------------------------- | ------ | ----------------------------------------- |
| `value`              | `string`                                      | `''`   | 编辑器文本，也就是 `v-model`              |
| `triggerCharacters`  | `string[]`                                    | `[]`   | 额外触发补全的字符                        |
| `customKeywords`     | `string[]`                                    | `[]`   | 额外的 SQL 关键字                         |
| `databaseOptions`    | `DatabaseOption[]`                            | `[]`   | 补全用的库、表、字段                      |
| `width`              | `number \| string`                            | `0`    | 像素或百分比。`0` 使用父元素宽度          |
| `height`             | `number \| string`                            | `100`  | 像素或百分比                              |
| `monacoEditorOption` | `editor.IStandaloneEditorConstructionOptions` | `{}`   | Monaco 原生选项，同名字段覆盖组件默认值   |
| `monacoEditorTheme`  | `'vs' \| 'vs-dark' \| 'hc-black'`             | `'vs'` | 主题                                      |

### 事件

| 事件               | 参数                                  | 说明               |
| ------------------ | ------------------------------------- | ------------------ |
| `update:value`     | `string`                              | 文本变化           |
| `editor-ready`     | `editor.IStandaloneCodeEditor`        | 编辑器创建完成     |
| `focus`            | —                                     | 获得焦点           |
| `blur`             | —                                     | 失去焦点           |
| `cursor-change`    | `editor.ICursorPositionChangedEvent`  | 光标移动           |
| `selection-change` | `editor.ICursorSelectionChangedEvent` | 选区变化           |

### 方法

通过组件 ref 调用。

| 方法                  | 返回值                                 | 说明                 |
| --------------------- | -------------------------------------- | -------------------- |
| `resetEditor`         | `void`                                 | 清空内容             |
| `insertText`          | `void`                                 | 在光标处插入         |
| `getSelectedText`     | `string`                               | 读取选区             |
| `replaceSelectedText` | `boolean`                              | 替换选区             |
| `replaceText`         | `void`                                 | 替换全部内容         |
| `getEditor`           | `editor.IStandaloneCodeEditor \| null` | 原始 Monaco 实例     |

## 使用说明

- 空格和 `.` 已经会触发补全。`triggerCharacters` 用来再加字符。
- `databaseOptions` 是补全目录。字段要带上 `databaseName` 和 `tableName`，别名补全才找得到。
- `width: 0` 读取父元素宽度。百分比宽度会在父元素尺寸变化时重新布局。
- `monacoEditorOption` 里的同名字段会覆盖组件默认值。
- Monaco 的 worker 仍来自 `monaco-editor`。这个包不内置编辑器本体。

## 构建产物说明

当前发布包包含：

- `dist/monaco-editor-vue2.es.js`：ESM
- `dist/monaco-editor-vue2.umd.js`：UMD
- `dist/monaco-editor-vue2.umd.min.js`：压缩后的 UMD
- `dist/monaco-editor-vue2.css`：样式
- `types/monaco-editor-vue2.d.ts`：TypeScript 类型声明

## 本地开发

```bash
pnpm install
pnpm run dev
pnpm run check
pnpm run test
pnpm run build
```

## 项目结构

- `src/components/monaco-editor-vue2.vue`：编辑器组件
- `src/components/index.ts`：库入口
- `rollup.config.js`：库构建
- `vite.config.ts`：demo

## License

[MIT](./LICENSE)
