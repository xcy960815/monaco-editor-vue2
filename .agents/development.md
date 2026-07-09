# Development

## Package Manager

Use pnpm. The lockfile is `pnpm-lock.yaml`, and the current workspace uses `pnpm-workspace.yaml`.

## Install

```bash
pnpm install
```

The docs package is inside the same workspace, so root install should also satisfy `docs/package.json`.

## Local Demo

```bash
pnpm dev
```

This runs Vite with `@vitejs/plugin-vue2`. `vite.config.mts` aliases `monaco-editor-vue2` to `src/components/index.ts`, so the demo exercises local source instead of the built package.

`pnpm serve` is an alias for `vite`.

## Build

```bash
pnpm build
```

Build steps from `package.json`:

1. `rollup -c`
2. `tsc -p tsconfig.rollup.json --emitDeclarationOnly`
3. `api-extractor run`
4. `rm -rf ./temp`

Rollup emits:

- `dist/monaco-editor-vue2.es.js`
- `dist/monaco-editor-vue2.umd.js`
- `dist/monaco-editor-vue2.umd.min.js`
- `dist/monaco-editor-vue2.css`

API Extractor emits:

- `types/monaco-editor-vue2.d.ts`

Important: `rollup.config.js` deletes and recreates `dist/`, `temp/`, and `types/` at build start.

## Type Check

```bash
pnpm check
```

This runs `tsc --noEmit` using `tsconfig.json`.

## Lint

```bash
pnpm lint
pnpm lint:fix
```

ESLint uses `eslint.config.mjs` with JavaScript, TypeScript, Vue 2, and Prettier compatibility config. It ignores generated and dependency paths such as `dist/**`, `temp/**`, `types/**`, `node_modules/**`, `.husky/**`, and `docs/.vitepress/**`.

## Format

```bash
pnpm format:check
pnpm format
```

Prettier config is `.prettierrc.json` with semicolons and single quotes. `.prettierignore` excludes `dist`, `temp`, `types`, `node_modules`, and `.pnpm-store`.

## Docs

```bash
pnpm docs:dev
pnpm docs:build
pnpm docs:preview
```

These run VitePress in `docs/`. There is no custom `docs/.vitepress/config.*` in the current tree; docs content is plain Markdown under `docs/` and `docs/zh-CN/`.

## Local Preview

```bash
pnpm preview
```

This runs `vite preview` for the Vite app. Use it after a Vite build if needed. For library output, prefer `pnpm build` plus manual inspection or consuming the package from an example app.

## Before Editing

- Read the source file that owns the behavior.
- Read nearby types and docs before changing public API.
- Check whether the target file is generated.
- Keep edits scoped; avoid formatting unrelated files.
