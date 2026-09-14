# AGENTS.md

## Project Snapshot

- `monaco-editor-vue2` is a Vue 2.7 component library that wraps Monaco Editor for SQL editing.
- Main runtime code lives in `src/components/`; the local Vite demo lives in `src/App.vue` and `src/main.ts`.
- The package exports a Vue plugin as default, a named `MonacoEditorVue2` component, and public TypeScript types.
- Rollup builds library files into `dist/`; TypeScript plus API Extractor roll up declarations into `types/monaco-editor-vue2.d.ts`.
- VitePress docs live under `docs/`; the docs package has its own `docs/package.json`.
- Unit tests use Vitest and live in `tests/`; run them with `pnpm test`.

## Start Here

- Read `.agents/project-overview.md` for package purpose, layout, and runtime shapes.
- Read `.agents/development.md` before running install, dev, build, lint, format, or docs commands.
- Read `.agents/architecture.md` before changing component behavior, completion logic, or public API.
- Read `.agents/testing.md` before validating changes or adding regression coverage.

## High-Value Paths

- `src/components/monaco-editor-vue2.vue`: Vue 2 component, props, Monaco lifecycle, `v-model` emit, layout, completion provider registration.
- `src/components/snippets.ts`: SQL completion engine for database, table, field, keyword, and alias suggestions.
- `src/components/types.ts`: public metadata and helper types.
- `src/components/index.ts`: package entry, Vue plugin install, named export, type re-exports.
- `rollup.config.js`: library build outputs, externals, CSS extraction, declaration cleanup side effects.
- `api-extractor.json`: declaration rollup from `temp/components/index.d.ts` to `types/monaco-editor-vue2.d.ts`.
- `docs/`: VitePress docs content in English and Chinese.

## Default Workflow For AI Agents

1. Read the relevant source, config, README, and docs before editing.
2. Keep changes small and scoped to the requested behavior.
3. Preserve the current public API unless the task explicitly asks for a breaking change.
4. Update docs or declarations when user-facing props, events, exports, or package outputs change.
5. Add or propose focused regression coverage for changed completion behavior.
6. Run the narrowest useful validation first, then broader checks when risk is higher.
7. Report any validation that cannot be run and why.

## Common Commands

- `pnpm install`: install workspace dependencies.
- `pnpm dev`: run the local Vite demo.
- `pnpm check`: run TypeScript checking with `tsc --noEmit`.
- `pnpm test`: run the Vitest unit tests in `tests/` (no browser required).
- `pnpm lint`: run ESLint.
- `pnpm format:check`: check Prettier formatting.
- `pnpm build`: build Rollup library output and declaration rollup.
- `pnpm docs:dev`: run VitePress docs locally.
- `pnpm docs:build`: build VitePress docs.
- `pnpm preview`: preview the Vite app after build.
- `pnpm docs:preview`: preview the built docs.

## Important Constraints

- Do not manually edit generated output: `dist/`, `temp/`, `types/monaco-editor-vue2.d.ts`, `docs/.vitepress/dist/`, `node_modules/`, `docs/node_modules/`, or `.pnpm-store/`.
- `rollup.config.js` deletes and recreates `dist/`, `temp/`, and `types/` during `pnpm build`.
- `vue` and `monaco-editor` are peer dependencies and Rollup externals; do not bundle them into the library without an explicit packaging decision.
- Monaco worker and asset setup are the host application's responsibility; keep README/docs clear about that.
- `pnpm test` (Vitest in `tests/`), `pnpm check`, `pnpm lint`, `pnpm build`, and manual demo/docs verification form the default safety net.
