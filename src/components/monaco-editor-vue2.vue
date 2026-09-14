<template>
  <div ref="monaco-editor-vue2" class="monaco-editor-vue2"></div>
</template>

<script lang="ts">
import { SqlSnippets } from './snippets';
import type { DatabaseOption, ThemeType } from './types';
import { editor, languages, Range } from 'monaco-editor';
import type { IDisposable, Position } from 'monaco-editor';
import Vue, { PropType } from 'vue';

// 编辑器事件句柄保存在该属性上而非 data(),避免 Vue 2 递归观察 IDisposable 对象
type MonacoEditorVM = Vue & { editorEventDisposables: IDisposable[] };

export default Vue.extend({
  name: 'MonacoEditorVue2',
  model: {
    prop: 'value',
    event: 'update:value',
  },
  props: {
    // 编译器的值
    value: {
      type: String,
      default: () => '',
    },

    // 触发字符
    triggerCharacters: {
      type: Array as PropType<Array<string>>,
      default: () => [],
    },

    // 自定义关键字
    customKeywords: {
      type: Array as PropType<Array<string>>,
      default: () => [],
    },

    // 数据库数据
    databaseOptions: {
      type: Array as PropType<Array<DatabaseOption>>,
      default: () => [],
    },

    // 编译器的width
    width: {
      type: [Number, String] as PropType<number | string>,
      default: () => 0,
    },

    // 编译器的高
    height: {
      type: [Number, String] as PropType<number | string>,
      default: () => 100,
      // required: true,
    },

    // 编译器配置项
    monacoEditorOption: {
      type: Object as PropType<editor.IStandaloneEditorConstructionOptions>,
      default: () => {
        return {};
      },
    },

    // 编译器主题
    monacoEditorTheme: {
      type: String as PropType<ThemeType>,
      default: 'vs',
    },
  },
  data() {
    return {
      // 编译器实例
      monacoEditor: null as editor.IStandaloneCodeEditor | null,
      // 编译器dom
      monacoEditorDom: null as HTMLElement | null,
      // 编译器提示
      completionItemProvider: null as IDisposable | null,
      // SQL 联想实例
      sqlSnippets: null as SqlSnippets | null,
      // 父容器尺寸变化监听
      resizeObserver: null as ResizeObserver | null,
      // 编译器默认配置项
      monacoEditorDefaultOption: {
        acceptSuggestionOnCommitCharacter: false,
        suggestSelection: 'first',
        fontFamily: 'MONACO',
        lineHeight: 30,
        value: this.value,
        language: 'sql',
        theme: this.monacoEditorTheme,
        selectOnLineNumbers: true,
        contextmenu: false, // 关闭右键
        suggestOnTriggerCharacters: true,
        fontSize: 14,
        folding: false, // 是否折叠
        // 是否启用小地图
        minimap: {
          enabled: false,
        },
      } as editor.IStandaloneEditorConstructionOptions,
    };
  },
  watch: {
    // 监听 编译器的值
    value: {
      handler: function (newSql: string) {
        const hasTextFocus = this.monacoEditor?.hasTextFocus();
        if (!hasTextFocus) this.monacoEditor?.setValue(newSql);
      },
    },

    // 监听 编译器的主题
    monacoEditorTheme: {
      handler: function (theme: ThemeType) {
        this.monacoEditor?.updateOptions({
          theme,
        });
      },
    },
    // 监听 编译器的宽高
    width: {
      handler: function () {
        this.setMonacoEditorStyle();
        this.syncResizeObserver();
      },
    },
    height: {
      handler: function () {
        this.setMonacoEditorStyle();
        this.syncResizeObserver();
      },
    },
    // 监听 数据库数据
    databaseOptions: {
      handler: function (databaseOptions: Array<DatabaseOption>) {
        this.sqlSnippets?.setDatabaseOption(databaseOptions);
      },
      deep: true,
    },
    // 监听 自定义关键字
    customKeywords: {
      handler: function (customKeywords: Array<string>) {
        this.sqlSnippets?.setCustomKeywords(customKeywords);
      },
      deep: true,
    },
  },

  created() {
    (this as MonacoEditorVM).editorEventDisposables = [];
  },

  mounted() {
    // setTimeout(() => {
    //   console.log(this.databaseOptions);
    // }, 0);
    this.$nextTick(() => {
      this.monacoEditorDom = this.$refs['monaco-editor-vue2'] as HTMLElement;
      this.initEditor();
    });
  },
  // 销毁时 销毁 编译器
  beforeDestroy() {
    // 先释放编辑器事件监听,再销毁编辑器实例
    const vm = this as MonacoEditorVM;
    vm.editorEventDisposables.forEach((disposable) => disposable.dispose());
    vm.editorEventDisposables = [];
    this.completionItemProvider?.dispose();
    this.resizeObserver?.disconnect();
    this.monacoEditor?.dispose();
    this.completionItemProvider = null;
    this.resizeObserver = null;
    this.sqlSnippets = null;
    this.monacoEditor = null;
  },

  methods: {
    // 设置 编译器 宽高
    setMonacoEditorStyle() {
      if (!this.monacoEditorDom?.parentElement) return;

      // 获取 monacoEditorDom 节点的父节点
      const parentElementRect =
        this.monacoEditorDom.parentElement.getBoundingClientRect();

      const editorWidth = this.resolveEditorSize(
        this.width,
        parentElementRect.width,
        parentElementRect.width,
      );
      const editorHeight = this.resolveEditorSize(
        this.height,
        parentElementRect.height,
        100,
      );

      // 设置 编译器 宽高
      this.monacoEditor?.layout({
        width: editorWidth,
        height: editorHeight,
      });
    },

    // 解析 number、百分比字符串和 px 字符串尺寸
    resolveEditorSize(
      size: number | string,
      parentSize: number,
      fallbackSize: number,
    ) {
      if (typeof size === 'number') {
        return size > 0 ? size : parentSize || fallbackSize;
      }

      const normalizedSize = size.trim();
      if (normalizedSize.endsWith('%')) {
        const ratio = Number(normalizedSize.replace('%', ''));
        return Number.isFinite(ratio)
          ? (parentSize * ratio) / 100 || fallbackSize
          : fallbackSize;
      }

      const pixelSize = Number.parseFloat(normalizedSize.replace('px', ''));
      return Number.isFinite(pixelSize)
        ? pixelSize
        : parentSize || fallbackSize;
    },

    // 当尺寸依赖父容器时，监听父容器变化并重新 layout
    syncResizeObserver() {
      this.resizeObserver?.disconnect();
      this.resizeObserver = null;

      if (!this.shouldObserveParentResize()) return;
      if (typeof window === 'undefined' || !('ResizeObserver' in window)) {
        return;
      }

      const parentElement = this.monacoEditorDom?.parentElement;
      if (!parentElement) return;

      this.resizeObserver = new ResizeObserver(() => {
        this.setMonacoEditorStyle();
      });
      this.resizeObserver.observe(parentElement);
    },

    shouldObserveParentResize() {
      return (
        this.usesParentSize(this.width) || this.usesParentSize(this.height)
      );
    },

    usesParentSize(size: number | string) {
      if (typeof size === 'number') return size <= 0;
      return size.trim().endsWith('%');
    },

    // 初始化 editor
    initEditor() {
      this.sqlSnippets = new SqlSnippets(
        this.customKeywords,
        this.databaseOptions,
      );

      this.completionItemProvider = languages.registerCompletionItemProvider(
        'sql',
        {
          // 提示的触发字符
          triggerCharacters: [' ', '.', ...this.triggerCharacters],
          // 因为在js代码中 range 属性不配置也可以正常显示  所以 在这里避免代码抛错  使用了一个 别名
          provideCompletionItems: (
            model: editor.ITextModel,
            position: Position,
          ) =>
            this.sqlSnippets!.provideCompletionItems(
              model,
              position,
            ) as languages.ProviderResult<languages.CompletionList>,
        },
      );
      const monacoEditorOption = {
        ...this.monacoEditorDefaultOption,
        ...this.monacoEditorOption,
        value: this.value,
        theme: this.monacoEditorTheme,
      };

      // 创建editor实例
      this.monacoEditor = editor.create(
        this.monacoEditorDom!,
        monacoEditorOption,
      );
      // 渲染 编译器 宽高
      this.setMonacoEditorStyle();
      this.syncResizeObserver();

      // 监听编译器里面的值的变化
      this.monacoEditor.onDidChangeModelContent(() => {
        this.$emit('update:value', this.monacoEditor?.getValue());
      });

      // 监听编辑器焦点、光标与选区变化
      (this as MonacoEditorVM).editorEventDisposables = [
        this.monacoEditor.onDidFocusEditorText(() => {
          this.$emit('focus');
        }),
        this.monacoEditor.onDidBlurEditorText(() => {
          this.$emit('blur');
        }),
        this.monacoEditor.onDidChangeCursorPosition((event) => {
          this.$emit('cursor-change', event);
        }),
        this.monacoEditor.onDidChangeCursorSelection((event) => {
          this.$emit('selection-change', event);
        }),
      ];

      // 编辑器实例就绪
      this.$emit('editor-ready', this.monacoEditor);
    },

    // 获取编辑器实例,未初始化时返回 null
    getEditor(): editor.IStandaloneCodeEditor | null {
      return this.monacoEditor;
    },

    // 重置 编译器 内容
    resetEditor() {
      this.monacoEditor?.setValue('');
    },

    // 在光标处插入文本
    insertText(text: string) {
      const position = this.monacoEditor?.getPosition();
      if (!this.monacoEditor || !position) return;

      this.monacoEditor.executeEdits('', [
        {
          range: new Range(
            position.lineNumber,
            position.column,
            position.lineNumber,
            position.column,
          ),
          text,
          forceMoveMarkers: true,
        },
      ]);
      this.monacoEditor.focus();
    },

    // 获取编辑器中当前选中的文本
    getSelectedText() {
      const selection = this.monacoEditor?.getSelection();
      const model = this.monacoEditor?.getModel();
      if (!selection || selection.isEmpty() || !model) return '';

      return model.getValueInRange(selection);
    },

    // 替换当前选中的文本
    replaceSelectedText(text: string) {
      const selection = this.monacoEditor?.getSelection();
      if (!this.monacoEditor || !selection || selection.isEmpty()) {
        return false;
      }

      this.monacoEditor.pushUndoStop();
      this.monacoEditor.executeEdits('', [
        {
          range: selection,
          text,
          forceMoveMarkers: true,
        },
      ]);
      this.monacoEditor.pushUndoStop();
      this.monacoEditor.focus();
      return true;
    },

    // 替换编辑器全部文本
    replaceText(text: string) {
      const model = this.monacoEditor?.getModel();
      if (!this.monacoEditor || !model) return;

      this.monacoEditor.pushUndoStop();
      this.monacoEditor.executeEdits('', [
        {
          range: model.getFullModelRange(),
          text,
          forceMoveMarkers: true,
        },
      ]);
      this.monacoEditor.pushUndoStop();
      this.monacoEditor.focus();
    },
  },
});
</script>

<style lang="less" scoped>
.monaco-editor-vue2 {
  position: relative;
}
</style>
