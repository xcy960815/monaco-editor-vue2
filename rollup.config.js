const fs = require('fs');
const path = require('path');
const commonjs = require('@rollup/plugin-commonjs');
const json = require('@rollup/plugin-json');
const resolve = require('@rollup/plugin-node-resolve');
const postcss = require('rollup-plugin-postcss');
const replace = require('@rollup/plugin-replace');
const typescript = require('@rollup/plugin-typescript');
const vue = require('rollup-plugin-vue');
const filesize = require('rollup-plugin-filesize');
const terser = require('@rollup/plugin-terser');
const ts = require('typescript');

const input = path.resolve(__dirname, 'src/components/index.ts');
const distDir = path.resolve(__dirname, 'dist');
const tempDir = path.resolve(__dirname, 'temp');
const typesDir = path.resolve(__dirname, 'types');

fs.rmSync(distDir, { recursive: true, force: true });
fs.rmSync(tempDir, { recursive: true, force: true });
fs.rmSync(typesDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });
fs.mkdirSync(typesDir, { recursive: true });

const globals = {
  vue: 'Vue',
  'monaco-editor': 'monaco',
  'monaco-editor/esm/vs/basic-languages/sql/sql.js':
    'monaco-editor/esm/vs/basic-languages/sql/sql.js',
};

const external = (id) =>
  id === 'vue' || id === 'monaco-editor' || id.startsWith('monaco-editor/');

const transpileVueScript = () => ({
  name: 'transpile-vue2-sfc-script',
  transform(code, id) {
    if (!id.includes('?rollup-plugin-vue=script.ts')) return null;

    const output = ts.transpileModule(code, {
      compilerOptions: {
        target: ts.ScriptTarget.ES2015,
        module: ts.ModuleKind.ESNext,
      },
    });

    return {
      code: output.outputText,
      map: null,
    };
  },
});

module.exports = {
  input,
  external,
  output: [
    {
      file: path.join(distDir, 'monaco-editor-vue2.es.js'),
      format: 'es',
    },
    {
      file: path.join(distDir, 'monaco-editor-vue2.umd.js'),
      format: 'umd',
      name: 'MonacoEditorVue2',
      exports: 'named',
      globals,
    },
    {
      file: path.join(distDir, 'monaco-editor-vue2.umd.min.js'),
      format: 'umd',
      name: 'MonacoEditorVue2',
      exports: 'named',
      globals,
      plugins: [terser()],
    },
  ],
  context: 'window',
  plugins: [
    resolve.nodeResolve({
      extensions: ['.mjs', '.js', '.json', '.ts', '.vue'],
    }),
    commonjs(),
    json(),
    replace({
      preventAssignment: true,
      'process.env.NODE_ENV': JSON.stringify('production'),
    }),
    vue({
      css: false,
      compileTemplate: true,
    }),
    transpileVueScript(),
    typescript({
      tsconfig: './tsconfig.rollup.json',
      include: ['**/*.ts', '**/*.vue?rollup-plugin-vue=script.ts'],
      filterRoot: false,
      compilerOptions: {
        declaration: false,
        declarationDir: undefined,
      },
    }),
    postcss({
      extract: path.join(distDir, 'monaco-editor-vue2.css'),
      extensions: ['.sass', '.less', '.scss', '.css'],
      minimize: true,
      sourceMap: false,
    }),
    filesize(),
  ],
};
