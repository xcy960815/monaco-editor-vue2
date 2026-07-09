# API

## Props

| 名称                 | 类型                                          | 默认值 | 说明                                  |
| -------------------- | --------------------------------------------- | ------ | ------------------------------------- |
| `value`              | `string`                                      | `''`   | 编辑器内容，支持 `v-model`。          |
| `triggerCharacters`  | `string[]`                                    | `[]`   | 额外的补全触发字符。                  |
| `customKeywords`     | `string[]`                                    | `[]`   | 自定义 SQL 关键字。                   |
| `databaseOptions`    | `DatabaseOption[]`                            | `[]`   | 数据库、表、字段元数据。              |
| `width`              | `number`                                      | `0`    | 编辑器宽度，为 `0` 时使用父容器宽度。 |
| `height`             | `number`                                      | `100`  | 编辑器高度。                          |
| `monacoEditorOption` | `editor.IStandaloneEditorConstructionOptions` | `{}`   | Monaco Editor 配置。                  |
| `monacoEditorTheme`  | `'vs' \| 'vs-dark' \| 'hc-black'`             | `'vs'` | Monaco 主题。                         |

## Events

| 名称           | 参数     | 说明                   |
| -------------- | -------- | ---------------------- |
| `update:value` | `string` | 编辑器内容变化时触发。 |
