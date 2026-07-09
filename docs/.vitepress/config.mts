import { defineConfig } from 'vitepress';

export default defineConfig({
  base: '/monaco-editor-vue2/',
  title: 'monaco-editor-vue2',
  description: 'A Vue 2 Monaco Editor component with SQL completion support.',
  themeConfig: {
    siteTitle: 'monaco-editor-vue2',
    nav: [
      { text: 'Guide', link: '/guide/install' },
      { text: 'Demo', link: '/guide/demo' },
      { text: 'API', link: '/guide/api' },
      { text: '中文', link: '/zh-CN/' },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Install', link: '/guide/install' },
          { text: 'Demo', link: '/guide/demo' },
          { text: 'API', link: '/guide/api' },
        ],
      },
    ],
  },
  locales: {
    'zh-CN': {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'monaco-editor-vue2',
      description: '基于 Vue 2 的 Monaco Editor SQL 编辑器组件。',
      themeConfig: {
        nav: [
          { text: '指南', link: '/zh-CN/guide/install' },
          { text: '示例', link: '/zh-CN/guide/demo' },
          { text: 'API', link: '/zh-CN/guide/api' },
          { text: 'English', link: '/' },
        ],
        sidebar: [
          {
            text: '指南',
            items: [
              { text: '安装', link: '/zh-CN/guide/install' },
              { text: '示例', link: '/zh-CN/guide/demo' },
              { text: 'API', link: '/zh-CN/guide/api' },
            ],
          },
        ],
      },
    },
  },
});
