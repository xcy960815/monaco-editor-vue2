import type { VueConstructor } from 'vue';

export declare type DatabaseOption = {
    databaseName: string;
    tableOptions: Array<TableOption>;
};

declare const _default: {
    install: (Vue: VueConstructor) => void;
};
export default _default;

export declare type FieldOption = {
    fieldName: string;
    fieldType: string;
    fieldComment: string;
    databaseName: string;
    tableName: string;
};

export declare const MonacoEditorVue2: VueConstructor;

export declare type TableOption = {
    tableName: string;
    tableComment: string;
    fieldOptions: Array<FieldOption>;
};

/**
 * 编译器主题枚举
 */
export declare type ThemeType = 'vs' | 'vs-dark' | 'hc-black';

export { }
