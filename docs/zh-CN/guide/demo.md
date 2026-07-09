# 示例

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
              tableComment: '用户表',
              fieldOptions: [
                {
                  fieldName: 'id',
                  fieldType: 'bigint',
                  fieldComment: '主键',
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
