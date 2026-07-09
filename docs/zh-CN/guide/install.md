# 安装

```bash
pnpm add monaco-editor-vue2 monaco-editor
```

全局注册：

```ts
import Vue from 'vue';
import MonacoEditorVue2 from 'monaco-editor-vue2';
import 'monaco-editor-vue2/style.css';

Vue.use(MonacoEditorVue2);
```

也可以按需引入组件：

```ts
import { MonacoEditorVue2 } from 'monaco-editor-vue2';
```
