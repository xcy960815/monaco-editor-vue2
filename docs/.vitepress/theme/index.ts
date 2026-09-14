import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';

import DemoPreview from './DemoPreview.vue';

import './style.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // 本仓库组件是 Vue 2 SFC，无法在 VitePress（Vue 3）运行时渲染。
    // 文档站仅注册纯静态示例组件；完整交互请运行仓库内的 pnpm dev 本地 demo。
    app.component('DemoPreview', DemoPreview);
  },
} satisfies Theme;
