# API

## Props

| Name                 | Type                                          | Default | Description                                      |
| -------------------- | --------------------------------------------- | ------- | ------------------------------------------------ |
| `value`              | `string`                                      | `''`    | Editor value used by `v-model`.                  |
| `triggerCharacters`  | `string[]`                                    | `[]`    | Extra completion trigger characters.             |
| `customKeywords`     | `string[]`                                    | `[]`    | Extra SQL completion keywords.                   |
| `databaseOptions`    | `DatabaseOption[]`                            | `[]`    | Database, table and field metadata.              |
| `width`              | `number`                                      | `0`     | Editor width. Uses parent width when set to `0`. |
| `height`             | `number`                                      | `100`   | Editor height.                                   |
| `monacoEditorOption` | `editor.IStandaloneEditorConstructionOptions` | `{}`    | Monaco editor options.                           |
| `monacoEditorTheme`  | `'vs' \| 'vs-dark' \| 'hc-black'`             | `'vs'`  | Monaco theme.                                    |

## Events

| Name           | Payload  | Description                          |
| -------------- | -------- | ------------------------------------ |
| `update:value` | `string` | Emitted when editor content changes. |
