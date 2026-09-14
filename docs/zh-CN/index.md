---
layout: home

hero:
  name: monaco-editor-vue2
  text: Vue 2 版 Monaco 编辑器
  tagline: 开箱即用的 Vue 2 Monaco Editor 组件，内置库、表、字段与关键字级别的 SQL 补全能力。
  actions:
    - theme: brand
      text: 快速开始
      link: /zh-CN/guide/install
    - theme: alt
      text: 示例
      link: /zh-CN/guide/demo
    - theme: alt
      text: GitHub
      link: https://github.com/xcy960815/monaco-editor-vue2

features:
  - title: 数据库感知的 SQL 补全
    details: 传入 databaseOptions 即可在输入时获得库、表、字段、别名与关键字的补全建议。
  - title: 原生 Vue 2 集成
    details: 面向 Vue 2.7 打造，支持 v-model 双向绑定与插件式安装，无需适配层。
  - title: 主题与布局自由
    details: 通过 props 控制编辑器主题、宽高，并可用 monacoEditorOption 微调 Monaco 行为。
---

## 效果预览

<DemoPreview>
SQL 补全建议的静态示意。在仓库内运行 <code>pnpm dev</code> 即可体验完整交互式 demo。
</DemoPreview>

## 快速开始

```bash
pnpm add monaco-editor-vue2 monaco-editor
```

```ts
import Vue from 'vue';
import MonacoEditorVue2 from 'monaco-editor-vue2';
import 'monaco-editor-vue2/style.css';

Vue.use(MonacoEditorVue2);
```

## 文档

- [安装](./guide/install.md)
- [示例](./guide/demo.md)
- [API](./guide/api.md)
