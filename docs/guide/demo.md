# Demo

```vue
<template>
  <monaco-editor-vue2
    v-model="sql"
    :height="360"
    :database-options="databaseOptions"
    :custom-keywords="['tenant_id']"
    monaco-editor-theme="vs-dark"
  />
</template>

<script>
export default {
  data() {
    return {
      sql: 'select * from users',
      databaseOptions: [
        {
          databaseName: 'demo',
          tableOptions: [
            {
              tableName: 'users',
              tableComment: 'User table',
              fieldOptions: [
                {
                  fieldName: 'id',
                  fieldType: 'bigint',
                  fieldComment: 'Primary key',
                  databaseName: 'demo',
                  tableName: 'users',
                },
              ],
            },
          ],
        },
      ],
    };
  },
};
</script>
```
