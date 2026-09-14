# API

## Props

| 名称                 | 类型                                          | 默认值 | 说明                                                    |
| -------------------- | --------------------------------------------- | ------ | ------------------------------------------------------- |
| `value`              | `string`                                      | `''`   | 编辑器内容，支持 `v-model`。                            |
| `triggerCharacters`  | `string[]`                                    | `[]`   | 额外的补全触发字符。                                    |
| `customKeywords`     | `string[]`                                    | `[]`   | 自定义 SQL 关键字。                                     |
| `databaseOptions`    | `DatabaseOption[]`                            | `[]`   | 数据库、表、字段元数据。                                |
| `width`              | `number \| string`                            | `0`    | 编辑器宽度，支持像素和百分比，为 `0` 时使用父容器宽度。 |
| `height`             | `number \| string`                            | `100`  | 编辑器高度，支持像素和百分比。                          |
| `monacoEditorOption` | `editor.IStandaloneEditorConstructionOptions` | `{}`   | Monaco Editor 配置，会与默认配置合并。                  |
| `monacoEditorTheme`  | `'vs' \| 'vs-dark' \| 'hc-black'`             | `'vs'` | Monaco 主题。                                           |

## Events

| 名称               | 参数                                  | 说明                           |
| ------------------ | ------------------------------------- | ------------------------------ |
| `update:value`     | `string`                              | 编辑器内容变化时触发。         |
| `editor-ready`     | `editor.IStandaloneCodeEditor`        | 编辑器实例创建完成后触发一次。 |
| `focus`            | -                                     | 编辑器获得焦点时触发。         |
| `blur`             | -                                     | 编辑器失去焦点时触发。         |
| `cursor-change`    | `editor.ICursorPositionChangedEvent`  | 光标位置变化时触发。           |
| `selection-change` | `editor.ICursorSelectionChangedEvent` | 选区变化时触发。               |

## Methods

通过组件 ref 调用。

| 名称                  | 参数           | 返回值                                 | 说明                                              |
| --------------------- | -------------- | -------------------------------------- | ------------------------------------------------- |
| `resetEditor`         | -              | `void`                                 | 清空编辑器内容。                                  |
| `insertText`          | `text: string` | `void`                                 | 在当前光标处插入文本。                            |
| `getSelectedText`     | -              | `string`                               | 获取当前选中文本。                                |
| `replaceSelectedText` | `text: string` | `boolean`                              | 替换当前选中文本。                                |
| `replaceText`         | `text: string` | `void`                                 | 替换编辑器全部内容。                              |
| `getEditor`           | -              | `editor.IStandaloneCodeEditor \| null` | 获取原生 Monaco 编辑器实例，未初始化时为 `null`。 |
