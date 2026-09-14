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

| Name               | Payload                               | Description                               |
| ------------------ | ------------------------------------- | ----------------------------------------- |
| `update:value`     | `string`                              | Emitted when editor content changes.      |
| `editor-ready`     | `editor.IStandaloneCodeEditor`        | Emitted once after the editor is created. |
| `focus`            | -                                     | Emitted when the editor gains focus.      |
| `blur`             | -                                     | Emitted when the editor loses focus.      |
| `cursor-change`    | `editor.ICursorPositionChangedEvent`  | Emitted when the cursor position changes. |
| `selection-change` | `editor.ICursorSelectionChangedEvent` | Emitted when the selection changes.       |

## Methods

Use these methods through a component ref.

| Name                  | Parameters     | Returns                                | Description                                   |
| --------------------- | -------------- | -------------------------------------- | --------------------------------------------- |
| `resetEditor`         | -              | `void`                                 | Clear the editor content.                     |
| `insertText`          | `text: string` | `void`                                 | Insert text at the current cursor.            |
| `getSelectedText`     | -              | `string`                               | Get the current selected text.                |
| `replaceSelectedText` | `text: string` | `boolean`                              | Replace the current selected text.            |
| `replaceText`         | `text: string` | `void`                                 | Replace the full editor content.              |
| `getEditor`           | -              | `editor.IStandaloneCodeEditor \| null` | Get the raw Monaco editor instance or `null`. |
