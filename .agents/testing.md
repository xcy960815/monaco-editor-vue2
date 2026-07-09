# Testing

## Current State

There is no configured automated test framework in this repository right now:

- No `test` script in `package.json`.
- No Vitest, Jest, Mocha, Cypress, or Playwright config in the current source tree.
- No test directory was found.

Default validation is therefore command-based plus manual demo/docs checks.

## Existing Validation Commands

Run these as appropriate for the change:

```bash
pnpm check
pnpm lint
pnpm format:check
pnpm build
pnpm docs:build
```

Use `pnpm dev` for manual verification of the Vue 2 demo and Monaco completion behavior.

## What To Manually Verify

For component or completion changes, verify in the demo:

- The editor mounts without console errors.
- `v-model` stays in sync between Monaco and the textarea.
- Theme switching updates Monaco.
- Width and height changes still call Monaco layout correctly.
- Default SQL keyword suggestions still appear.
- Custom keywords from `customKeywords` appear and insert correctly.
- `databaseOptions` suggestions show databases, tables, and fields.
- `database.table` completion returns tables for the database.
- Alias completion works for representative `from users u` and `join orders o on ...` SQL.

## Adding Regression Tests

When adding a test framework, prefer focused unit tests for `src/components/snippets.ts` first. That file contains the highest-value pure logic and can be tested with a mocked Monaco text model.

Suggested first test targets:

- `getDatabaseOptionsSuggestions()` returns database labels with database sort order.
- `getTableOptionsSuggestions()` returns all tables across databases.
- `getTableOptionsSuggestByDatabaseName()` filters by database name.
- `getFieldOptionsSuggestions()` returns fields with documentation metadata.
- `getTableNameAndTableAlia()` parses common `from` and `join` alias forms.
- `provideCompletionItems()` returns the expected suggestion group for:
  - default cursor position
  - after `from`
  - after `join`
  - after `database.`
  - after `select`
  - after `alias.`

If adding component tests later, cover:

- editor creation on mount
- provider registration
- `update:value` emission
- watcher behavior for `value`, `width`, `height`, and `monacoEditorTheme`
- disposal on `beforeDestroy`

## AI Agent Testing Workflow

1. Identify the behavior surface touched by the change.
2. Add or update focused tests if a test framework exists, or document the missing framework if it does not.
3. Run `pnpm check` for type safety.
4. Run `pnpm lint` for code quality.
5. Run `pnpm build` for package output and declaration generation when exports, types, CSS, or build config changed.
6. Run `pnpm docs:build` when docs changed.
7. Report exactly which commands passed, failed, or could not be run.
