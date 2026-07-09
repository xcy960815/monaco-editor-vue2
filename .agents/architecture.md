# Architecture

## Core Modules

- `src/components/index.ts`
  - Imports the Vue SFC.
  - Exports `MonacoEditorVue2` as a named component.
  - Re-exports public types from `types.ts`.
  - Provides the default Vue plugin object with `install(Vue)`.

- `src/components/monaco-editor-vue2.vue`
  - Owns the Vue component API and Monaco editor lifecycle.
  - Declares `model` as `{ prop: 'value', event: 'update:value' }` for `v-model`.
  - Creates a Monaco editor in `mounted()` after `$nextTick`.
  - Registers SQL completion with `languages.registerCompletionItemProvider('sql', ...)`.
  - Emits `update:value` on Monaco content changes.
  - Relayouts Monaco when `width` or `height` changes, and observes parent resize when sizing depends on the parent.
  - Updates the Monaco theme when `monacoEditorTheme` changes.

- `src/components/snippets.ts`
  - Defines `SqlSnippets`, the completion engine.
  - Builds keyword suggestions from Monaco SQL language data plus `customKeywords`.
  - Reads `databaseOptions` for database, table, and field suggestions.
  - Uses cursor context to decide which suggestion group to return.
  - Parses simple `from` and `join` SQL patterns to detect table aliases.

- `src/components/types.ts`
  - Defines public metadata types: `DatabaseOption`, `TableOption`, `FieldOption`.
  - Defines `ThemeType`.
  - Defines internal completion helper types.

## Data Flow

1. A consumer passes `value`, `customKeywords`, `triggerCharacters`, `databaseOptions`, dimensions, theme, and optional Monaco editor options.
2. `monaco-editor-vue2.vue` creates a `SqlSnippets` instance with `customKeywords` and `databaseOptions`.
3. The component registers a Monaco SQL completion provider with trigger characters `[' ', '.', ...triggerCharacters]`.
4. Monaco calls `provideCompletionItems(model, position)`.
5. `SqlSnippets` reads text around the cursor and returns database, table, field, alias-field, keyword, or mixed suggestions.
6. Monaco applies the selected completion to the editor.
7. When content changes, the component emits `update:value` for Vue `v-model`.

## Public API

Props from the component:

- `value: string`
- `triggerCharacters: string[]`
- `customKeywords: string[]`
- `databaseOptions: DatabaseOption[]`
- `width: number | string`
- `height: number | string`
- `monacoEditorOption: editor.IStandaloneEditorConstructionOptions`
- `monacoEditorTheme: 'vs' | 'vs-dark' | 'hc-black'`

Event:

- `update:value` with the current editor string.

Ref-accessible component methods:

- `resetEditor()`
- `insertText(text: string)`
- `getSelectedText()`
- `replaceSelectedText(text: string)`
- `replaceText(text: string)`

Exports:

- Default Vue plugin.
- Named `MonacoEditorVue2`.
- Types: `DatabaseOption`, `TableOption`, `FieldOption`, `ThemeType`.

## Completion Behavior

- After `from`, `join`, or comma-separated table positions, suggestions favor database names.
- After `databaseName.`, suggestions return tables for that database.
- After field-oriented clauses such as `select`, `where`, `group by`, `order by`, `and`, `or`, `having`, `distinct`, and `on`, suggestions favor fields.
- Default fallback returns databases, tables, and keywords.
- Alias support is regex-based and handles common `from table alias`, `from table as alias`, and `join table alias on` patterns.

## Build Architecture

- Rollup input is `src/components/index.ts`.
- `vue` and `monaco-editor` are external dependencies.
- CSS from the Vue component is extracted to `dist/monaco-editor-vue2.css`.
- UMD builds use global names for Vue and Monaco.
- Type declarations are generated into `temp/` and rolled up to `types/monaco-editor-vue2.d.ts`.

## Extension Points

- Add new public props in `monaco-editor-vue2.vue`, then update README, docs, and public declarations via build.
- Add completion behavior in `SqlSnippets.provideCompletionItems` and helper methods.
- Add new metadata fields by updating `types.ts`, completion rendering, README, docs, and regression coverage.
- Adjust package outputs in `rollup.config.js` and `package.json` exports together.

## Caution Areas

- `monacoEditorOption` is merged over the default options; `value` and `monacoEditorTheme` are then applied from props.
- The completion provider is registered globally for Monaco `sql`. Be careful with disposal and repeated component instances.
- Alias parsing is regex-based, so broaden it with regression cases before changing patterns.
- `setMonacoEditorStyle()` assumes the editor DOM and parent element exist.
- Host applications still need to configure Monaco workers and assets for production.
