<template>
  <main class="demo-shell">
    <section class="demo-toolbar">
      <div>
        <h1>monaco-editor-vue2 demo</h1>
        <p>Vue 2 Monaco SQL editor with database-aware completion.</p>
      </div>

      <div class="demo-actions">
        <button type="button" @click="applySelectTemplate">SELECT</button>
        <button type="button" @click="applyJoinTemplate">JOIN</button>
        <button type="button" @click="toggleTheme">
          {{ monacoEditorTheme === 'vs-dark' ? 'Light' : 'Dark' }}
        </button>
      </div>
    </section>

    <section class="demo-layout">
      <div class="demo-editor">
        <monaco-editor-vue2
          v-model="sql"
          :height="520"
          :database-options="databaseOptions"
          :custom-keywords="customKeywords"
          :trigger-characters="['$']"
          :monaco-editor-theme="monacoEditorTheme"
        />
      </div>

      <aside class="demo-panel">
        <label class="demo-field">
          <span>SQL value</span>
          <textarea v-model="sql" rows="12" />
        </label>

        <div class="demo-section">
          <h2>Completion Metadata</h2>
          <ul>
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

        <div class="demo-section">
          <h2>Custom Keywords</h2>
          <div class="keyword-list">
            <span v-for="keyword in customKeywords" :key="keyword">
              {{ keyword }}
            </span>
          </div>
        </div>
      </aside>
    </section>
  </main>
</template>

<script lang="ts">
import Vue from 'vue';
import type { DatabaseOption, ThemeType } from './components/types';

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
    };
  },
  methods: {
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
    toggleTheme(): void {
      this.monacoEditorTheme =
        this.monacoEditorTheme === 'vs-dark' ? 'vs' : 'vs-dark';
    },
  },
});
</script>

<style scoped lang="less">
.demo-shell {
  min-height: 100vh;
  padding: 24px;
  color: #202124;
  background: #f4f6f8;
}

.demo-toolbar {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 20px;

  h1 {
    margin: 0 0 6px;
    font-size: 24px;
    line-height: 1.25;
  }

  p {
    margin: 0;
    color: #5f6368;
  }
}

.demo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  button {
    min-width: 72px;
    height: 34px;
    padding: 0 12px;
    border: 1px solid #c8d0d8;
    border-radius: 6px;
    color: #1f2933;
    cursor: pointer;
    background: #ffffff;
  }
}

.demo-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 16px;
  align-items: stretch;
}

.demo-editor,
.demo-panel {
  min-width: 0;
  border: 1px solid #d9e0e7;
  border-radius: 8px;
  background: #ffffff;
}

.demo-editor {
  overflow: hidden;
}

.demo-panel {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 16px;
}

.demo-field {
  display: grid;
  gap: 8px;

  span {
    font-size: 13px;
    font-weight: 600;
    color: #48515a;
  }

  textarea {
    width: 100%;
    min-height: 220px;
    padding: 10px;
    border: 1px solid #ccd4dc;
    border-radius: 6px;
    font-family: Monaco, Menlo, Consolas, monospace;
    font-size: 13px;
    line-height: 1.5;
    resize: vertical;
  }
}

.demo-section {
  h2 {
    margin: 0 0 10px;
    font-size: 14px;
  }

  ul {
    display: grid;
    gap: 8px;
    padding: 0;
    margin: 0;
    list-style: none;
  }

  li {
    display: flex;
    gap: 10px;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid #edf1f5;
    font-size: 13px;
  }

  li:last-child {
    border-bottom: 0;
  }
}

.keyword-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  span {
    padding: 4px 8px;
    border-radius: 999px;
    color: #0f5132;
    font-size: 12px;
    background: #d1e7dd;
  }
}

@media (max-width: 960px) {
  .demo-layout {
    grid-template-columns: 1fr;
  }

  .demo-toolbar {
    flex-direction: column;
  }
}
</style>
