# API

## Props

| Name                 | Type                                          | Default | Description                                                                       |
| -------------------- | --------------------------------------------- | ------- | --------------------------------------------------------------------------------- |
| `value`              | `string`                                      | `''`    | Editor value used by `v-model`.                                                   |
| `triggerCharacters`  | `string[]`                                    | `[]`    | Extra completion trigger characters.                                              |
| `customKeywords`     | `string[]`                                    | `[]`    | Extra SQL completion keywords.                                                    |
| `databaseOptions`    | `DatabaseOption[]`                            | `[]`    | Database, table and field metadata.                                               |
| `width`              | `number \| string`                            | `0`     | Editor width. Supports pixels and percentages. Uses parent width when set to `0`. |
| `height`             | `number \| string`                            | `100`   | Editor height. Supports pixels and percentages.                                   |
| `monacoEditorOption` | `editor.IStandaloneEditorConstructionOptions` | `{}`    | Monaco editor options merged with defaults.                                       |
| `monacoEditorTheme`  | `'vs' \| 'vs-dark' \| 'hc-black'`             | `'vs'`  | Monaco theme.                                                                     |

## Events

| Name           | Payload  | Description                          |
| -------------- | -------- | ------------------------------------ |
| `update:value` | `string` | Emitted when editor content changes. |

## Methods

Use these methods through a component ref.

| Name                  | Parameters     | Returns   | Description                        |
| --------------------- | -------------- | --------- | ---------------------------------- |
| `resetEditor`         | -              | `void`    | Clear the editor content.          |
| `insertText`          | `text: string` | `void`    | Insert text at the current cursor. |
| `getSelectedText`     | -              | `string`  | Get the current selected text.     |
| `replaceSelectedText` | `text: string` | `boolean` | Replace the selected text.         |
| `replaceText`         | `text: string` | `void`    | Replace the full editor content.   |
