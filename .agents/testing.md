# Testing

## Current State

The repository uses [Vitest](https://vitest.dev/) as its test runner. `package.json` defines a `test` script:

```sh
pnpm test
```

Tests live in `tests/`. `tests/snippets.spec.ts` covers the SQL completion engine (`src/components/snippets.ts`) using pure stubs, so it runs in Node without a browser or a real Monaco build. The stubs live in `tests/stubs/` and are wired in through aliases in `vitest.config.ts`:

- `monaco-editor` is stubbed to expose only `languages.CompletionItemKind` (numeric values matching Monaco).
- `monaco-editor/esm/vs/basic-languages/sql/sql.js` is stubbed because the 0.27 legacy entry cannot be resolved by Vite directly.

Note: `node_modules` is installed with the pnpm 11 store. If you need to add dependencies, use `npx pnpm@11 add -D <pkg>`; a plain `pnpm add` may fail with `ERR_PNPM_UNEXPECTED_STORE`.

Existing validation commands are:

```sh
pnpm test
pnpm check
pnpm lint
pnpm format:check
pnpm build
pnpm docs:build
```

For source changes, run at least:

```sh
pnpm test
pnpm check
pnpm lint
```

For docs-only changes where a full docs build is unnecessary, run:

```sh
pnpm format:check
```

## Covered Behavior

`tests/snippets.spec.ts` keeps the following completion rules as regression tests:

- `from` / `join` contexts suggest databases (sortText `0`, kind `Class`).
- `databaseName.` suggests only the tables of that database, with the database name and table comment in `detail`.
- `alias.` suggests fields of the aliased table (sortText `2`, kind `Field`), including comment and type details.
- Table-name completion works without an alias (`tableName.`).
- `select` and similar clauses suggest all known fields.
- Custom keywords appear in default keyword suggestions (kind `Keyword`, sortText `3`).
- Table aliases do not leak across `;`-separated statements.
- Quoted (`` ` ``) and case-variant database identifiers normalize correctly.
- `join ... on` suggests fields by the join alias.
- `setCustomKeywords` / `setDatabaseOption` hot updates change subsequent suggestions.

## Manual Regression Areas

Use `pnpm dev` and the demo in `src/App.vue` to manually verify what unit tests cannot cover:

- editor mounts without console errors
- `v-model` updates when editing content
- `resetEditor()` clears the editor
- changing height and width relayouts Monaco
- changing `monacoEditorTheme` updates the theme
- `editor-ready` / `focus` / `blur` / `cursor-change` / `selection-change` events fire
- `getEditor()` returns the live Monaco instance

## Adding Tests

Put new specs in `tests/*.spec.ts` so `vitest.config.ts` picks them up. Keep Monaco-dependent logic behind stubs in `tests/stubs/` when the logic under test is plain TypeScript. Component-level (DOM) tests are not set up yet; if they become necessary, add `@vue/test-utils` for Vue 2 together with a `jsdom` or `happy-dom` environment in the same change.

## AI Agent Testing Workflow

1. Identify the behavior surface touched by the change.
2. Add or update focused tests in `tests/` for changed completion or engine behavior.
3. Run `pnpm test` for unit coverage.
4. Run `pnpm check` for type safety.
5. Run `pnpm lint` for code quality.
6. Run `pnpm build` for package output and declaration generation when exports, types, CSS, or build config changed.
7. Run `pnpm docs:build` when docs changed.
8. Report exactly which commands passed, failed, or could not be run.
