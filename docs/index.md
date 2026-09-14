---
layout: home

hero:
  name: monaco-editor-vue2
  text: Monaco Editor for Vue 2
  tagline: A drop-in Vue 2 Monaco Editor component with database-aware SQL completion for databases, tables, fields and custom keywords.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/install
    - theme: alt
      text: Demo
      link: /guide/demo
    - theme: alt
      text: GitHub
      link: https://github.com/xcy960815/monaco-editor-vue2

features:
  - title: Database-aware SQL completion
    details: Feed databaseOptions in and get suggestions for databases, tables, fields, aliases and keywords as you type.
  - title: True Vue 2 integration
    details: Built for Vue 2.7 with v-model binding and an install-as-plugin API, no adapter layers required.
  - title: Theme and layout friendly
    details: Control the editor theme, width and height through props and fine-tune Monaco via monacoEditorOption.
---

## Live Preview

<DemoPreview>
Static preview of the SQL completion suggestions. Run <code>pnpm dev</code> in the
repository for the fully interactive demo.
</DemoPreview>

## Quick Start

```bash
pnpm add monaco-editor-vue2 monaco-editor
```

```ts
import Vue from 'vue';
import MonacoEditorVue2 from 'monaco-editor-vue2';
import 'monaco-editor-vue2/style.css';

Vue.use(MonacoEditorVue2);
```

## Guides

- [Install](./guide/install.md)
- [Demo](./guide/demo.md)
- [API](./guide/api.md)
