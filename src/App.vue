<template>
  <div class="app-shell">
    <div class="backdrop" aria-hidden="true">
      <div class="backdrop-glow backdrop-glow-a"></div>
      <div class="backdrop-glow backdrop-glow-b"></div>
      <div class="backdrop-grid"></div>
    </div>

    <header class="app-header">
      <a
        class="brand"
        href="#editor"
        @click.prevent="scrollToSection('editor')"
      >
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="m9 7.5-4.5 4.5L9 16.5" />
            <path d="m15 7.5 4.5 4.5L15 16.5" />
            <path d="M13.2 5.5 10.8 18.5" class="slash" />
          </svg>
        </span>
        <span class="brand-name">monaco-editor-<strong>vue2</strong></span>
      </a>

      <nav class="header-actions">
        <button
          class="icon-button"
          type="button"
          aria-label="切换明暗主题"
          @click="toggleShellTheme"
        >
          <svg
            class="icon-sun"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path
              d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19"
            />
          </svg>
          <svg
            class="icon-moon"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path d="M20 13.2A8.2 8.2 0 0 1 10.8 4 8.2 8.2 0 1 0 20 13.2Z" />
          </svg>
        </button>
        <a class="github-link" :href="repoUrl" target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.57 9.57 0 0 1 12 6.82a9.55 9.55 0 0 1 2.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
            />
          </svg>
          <span>GitHub</span>
        </a>
      </nav>
    </header>

    <section class="hero-strip">
      <div class="hero-main">
        <div class="hero-badges">
          <span class="badge badge-live"><i></i>Live Demo</span>
          <span class="badge">{{ versionBadge }}</span>
          <span class="badge">Vue 2</span>
          <span class="badge">MIT</span>
        </div>
        <h1>
          把 Monaco 编辑器装进 Vue 2。<span class="grad"
            >SQL 补全开箱即用。</span
          >
        </h1>
      </div>
      <div class="install-pill">
        <code>{{ installCommand }}</code>
        <button
          class="icon-button"
          type="button"
          aria-label="复制安装命令"
          @click="copyInstall"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="8" y="8" width="11" height="11" rx="2" />
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
          </svg>
        </button>
      </div>
    </section>

    <main class="playground">
      <aside class="case-nav">
        <nav class="case-nav-inner">
          <p class="case-nav-title">演示场景</p>
          <button
            v-for="scene in scenes"
            :key="scene.id"
            class="case-link"
            :class="{ active: activeSection === scene.id }"
            type="button"
            @click="scrollToSection(scene.id)"
          >
            {{ scene.label }}
          </button>
          <p class="case-nav-note">
            在编辑器输入 from、join 或 $
            触发补全，观察库、表、字段与关键字建议。
          </p>
        </nav>
      </aside>

      <section class="layout-page">
        <section id="editor" class="stage-section">
          <div class="stage-head">
            <h2>编辑器</h2>
            <p>
              v-model
              双向绑定；页面切换明暗主题时编辑器主题跟随，也可在工具栏手动切换。
            </p>
          </div>
          <div class="toolbar-card">
            <button class="btn" type="button" @click="applySelectTemplate">
              SELECT 模板
            </button>
            <button class="btn" type="button" @click="applyJoinTemplate">
              JOIN 模板
            </button>
            <span class="toolbar-spacer" aria-hidden="true"></span>
            <button class="btn" type="button" @click="toggleMonacoTheme">
              {{ monacoEditorTheme === 'vs-dark' ? 'Light' : 'Dark' }}
            </button>
          </div>
          <div class="editor-card">
            <monaco-editor-vue2
              v-model="sql"
              :height="460"
              :database-options="databaseOptions"
              :custom-keywords="customKeywords"
              :trigger-characters="['$']"
              :monaco-editor-theme="monacoEditorTheme"
            />
          </div>
        </section>

        <div class="stage-grid">
          <section id="value" class="stage-section stage-area-value">
            <div class="stage-head">
              <h2>SQL value</h2>
              <p>textarea 与编辑器共享同一个 v-model。</p>
            </div>
            <div class="panel-card panel-card-value">
              <textarea v-model="sql" rows="12" spellcheck="false"></textarea>
            </div>
          </section>

          <section id="metadata" class="stage-section">
            <div class="stage-head">
              <h2>补全元数据</h2>
              <p>databaseOptions 驱动库、表、字段建议。</p>
            </div>
            <div class="panel-card">
              <ul class="meta-list">
                <li
                  v-for="databaseOption in databaseOptions"
                  :key="databaseOption.databaseName"
                >
                  <strong>{{ databaseOption.databaseName }}</strong>
                  <span>
                    {{ databaseOption.tableOptions.length }} tables,
                    {{ getFieldCount(databaseOption) }} fields
                  </span>
                </li>
              </ul>
            </div>
          </section>

          <section id="keywords" class="stage-section">
            <div class="stage-head">
              <h2>自定义关键字</h2>
              <p>customKeywords 配合 triggerCharacters 的 $ 前缀触发。</p>
            </div>
            <div class="panel-card">
              <div class="keyword-list">
                <span v-for="keyword in customKeywords" :key="keyword">
                  {{ keyword }}
                </span>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>

    <div class="toast-stack" aria-live="polite">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="toast"
        :class="['toast-' + toast.kind, { leaving: toast.leaving }]"
      >
        {{ toast.message }}
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue';
import pkg from '../package.json';
import type { DatabaseOption, ThemeType } from './components/types';

interface ToastItem {
  id: number;
  kind: 'ok' | 'err';
  message: string;
  leaving: boolean;
}

const THEME_STORAGE_KEY = 'mev2-demo-theme';
const repoUrl = 'https://github.com/xcy960815/monaco-editor-vue2';

const databaseOptions: DatabaseOption[] = [
  {
    databaseName: 'analytics',
    tableOptions: [
      {
        tableName: 'users',
        tableComment: 'User profile table',
        fieldOptions: [
          {
            fieldName: 'id',
            fieldType: 'bigint',
            fieldComment: 'Primary key',
            databaseName: 'analytics',
            tableName: 'users',
          },
          {
            fieldName: 'name',
            fieldType: 'varchar',
            fieldComment: 'Display name',
            databaseName: 'analytics',
            tableName: 'users',
          },
          {
            fieldName: 'created_at',
            fieldType: 'datetime',
            fieldComment: 'Created time',
            databaseName: 'analytics',
            tableName: 'users',
          },
        ],
      },
      {
        tableName: 'orders',
        tableComment: 'Order fact table',
        fieldOptions: [
          {
            fieldName: 'id',
            fieldType: 'bigint',
            fieldComment: 'Order id',
            databaseName: 'analytics',
            tableName: 'orders',
          },
          {
            fieldName: 'user_id',
            fieldType: 'bigint',
            fieldComment: 'User id',
            databaseName: 'analytics',
            tableName: 'orders',
          },
          {
            fieldName: 'total_amount',
            fieldType: 'decimal',
            fieldComment: 'Order amount',
            databaseName: 'analytics',
            tableName: 'orders',
          },
        ],
      },
    ],
  },
];

export default Vue.extend({
  name: 'App',
  data() {
    return {
      sql: 'select u.id, u.name, o.total_amount\nfrom users u\njoin orders o on u.id = o.user_id\nwhere $tenant_id = 1',
      databaseOptions,
      customKeywords: ['$tenant_id', '$biz_date', '$region'],
      monacoEditorTheme: 'vs-dark' as ThemeType,
      // index.html 内联脚本已按 localStorage / 系统偏好设置好 data-theme
      isDark: document.documentElement.dataset.theme !== 'light',
      scenes: [
        { id: 'editor', label: '编辑器' },
        { id: 'value', label: 'SQL value' },
        { id: 'metadata', label: '补全元数据' },
        { id: 'keywords', label: '自定义关键字' },
      ],
      activeSection: 'editor',
      toasts: [] as ToastItem[],
      toastSeq: 0,
    };
  },
  computed: {
    installCommand(): string {
      return `npm i ${pkg.name}`;
    },
    versionBadge(): string {
      return `v${pkg.version}`;
    },
    repoUrl(): string {
      return repoUrl;
    },
  },
  mounted(): void {
    // 编辑器默认主题与页面主题保持一致，之后仍可用工具栏手动切换
    this.monacoEditorTheme = this.isDark ? 'vs-dark' : 'vs';
  },
  methods: {
    toggleShellTheme(): void {
      this.isDark = !this.isDark;
      this.applyShellTheme();
    },
    applyShellTheme(): void {
      const theme = this.isDark ? 'dark' : 'light';
      document.documentElement.dataset.theme = theme;
      document.documentElement.classList.toggle('dark', this.isDark);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute('content', this.isDark ? '#070a0f' : '#f4f6fa');
      }
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        /* localStorage 不可用时仅对当前会话生效 */
      }
      this.monacoEditorTheme = this.isDark ? 'vs-dark' : 'vs';
    },
    toggleMonacoTheme(): void {
      this.monacoEditorTheme =
        this.monacoEditorTheme === 'vs-dark' ? 'vs' : 'vs-dark';
    },
    scrollToSection(id: string): void {
      this.activeSection = id;
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    copyInstall(): void {
      const done = (ok: boolean) =>
        this.showToast(ok ? '安装命令已复制' : '复制失败', ok ? 'ok' : 'err');
      if (
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function'
      ) {
        navigator.clipboard
          .writeText(this.installCommand)
          .then(() => done(true))
          .catch(() => done(this.fallbackCopy(this.installCommand)));
      } else {
        done(this.fallbackCopy(this.installCommand));
      }
    },
    // 受限环境（无剪贴板权限/非安全上下文）下的复制降级方案
    fallbackCopy(text: string): boolean {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(textarea);
      return ok;
    },
    showToast(message: string, kind: 'ok' | 'err' = 'ok'): void {
      const id = ++this.toastSeq;
      this.toasts.push({ id, kind, message, leaving: false });
      window.setTimeout(() => {
        this.dismissToast(id);
      }, 2200);
    },
    dismissToast(id: number): void {
      const toast = this.toasts.find((item) => item.id === id);
      if (!toast) return;
      toast.leaving = true;
      window.setTimeout(() => {
        this.toasts = this.toasts.filter((item) => item.id !== id);
      }, 240);
    },
    applySelectTemplate(): void {
      this.sql =
        'select id, name, created_at\nfrom analytics.users\nwhere $tenant_id = 1';
    },
    applyJoinTemplate(): void {
      this.sql =
        'select u.id, u.name, o.total_amount\nfrom users u\njoin orders o on u.id = o.user_id\nwhere $biz_date = current_date';
    },
    getFieldCount(databaseOption: DatabaseOption): number {
      return databaseOption.tableOptions.reduce(
        (total, tableOption) => total + tableOption.fieldOptions.length,
        0,
      );
    },
  },
});
</script>
