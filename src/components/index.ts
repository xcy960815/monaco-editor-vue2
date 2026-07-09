import type { VueConstructor } from 'vue';
import MonacoEditorVue2Component from './monaco-editor-vue2.vue';
export type {
  DatabaseOption,
  FieldOption,
  TableOption,
  ThemeType,
} from './types';

export const MonacoEditorVue2 = MonacoEditorVue2Component as VueConstructor;

const install = (Vue: VueConstructor) => {
  Vue.component('monaco-editor-vue2', MonacoEditorVue2);
};

export default {
  install,
};
