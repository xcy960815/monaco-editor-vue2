<template>
  <figure class="demo-preview">
    <div class="demo-preview-frame">
      <div class="demo-preview-chrome">
        <span class="dot dot-a"></span>
        <span class="dot dot-b"></span>
        <span class="dot dot-c"></span>
        <span class="demo-preview-file">query.sql</span>
        <span class="demo-preview-lang">SQL</span>
      </div>
      <div class="demo-preview-body">
        <!-- prettier-ignore -->
        <div class="demo-preview-lines">
          <div class="demo-line">
            <span class="ln">1</span>
            <code><span class="kw">select</span> u<span class="pn">.</span>id<span class="pn">,</span> u<span class="pn">.</span>name<span class="pn">,</span> o<span class="pn">.</span><span class="fd">total_amount</span></code>
          </div>
          <div class="demo-line">
            <span class="ln">2</span>
            <code><span class="kw">from</span> <span class="tb">users</span> u</code>
          </div>
          <div class="demo-line">
            <span class="ln">3</span>
            <code><span class="kw">join</span> <span class="tb">orders</span> o <span class="kw">on</span> u<span class="pn">.</span>id <span class="pn">=</span> o<span class="pn">.</span>user_id</code>
          </div>
          <div class="demo-line">
            <span class="ln">4</span>
            <code><span class="kw">where</span> <span class="vr">$tenant_id</span> <span class="pn">=</span> <span class="nm">1</span></code>
          </div>
          <div class="demo-line">
            <span class="ln">5</span>
            <code><span class="pn">-- 输入 from / join / $ 触发补全</span></code>
          </div>
        </div>
        <div class="demo-preview-suggest" aria-hidden="true">
          <p class="suggest-title">补全建议</p>
          <div class="suggest-row selected">
            <i class="kind kind-table"></i
            ><span class="suggest-name">orders</span>
            <span class="suggest-detail">table</span>
          </div>
          <div class="suggest-row">
            <i class="kind kind-table"></i
            ><span class="suggest-name">users</span>
            <span class="suggest-detail">table</span>
          </div>
          <div class="suggest-row">
            <i class="kind kind-field"></i
            ><span class="suggest-name">total_amount</span>
            <span class="suggest-detail">decimal</span>
          </div>
          <div class="suggest-row">
            <i class="kind kind-keyword"></i
            ><span class="suggest-name">$tenant_id</span>
            <span class="suggest-detail">keyword</span>
          </div>
        </div>
      </div>
    </div>
    <figcaption class="demo-preview-caption"><slot /></figcaption>
  </figure>
</template>

<style scoped>
/* 编辑器示意本身固定为深色代码表面（Monaco 视觉），外框随文档主题分层 */
.demo-preview {
  margin: 24px 0;
}

.demo-preview-frame {
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: #0c1119;
  box-shadow: 0 20px 60px rgb(15 23 42 / 14%);
}

.dark .demo-preview-frame {
  box-shadow: 0 20px 60px rgb(0 0 0 / 35%);
}

.demo-preview-chrome {
  display: flex;
  gap: 6px;
  padding: 9px 14px;
  border-bottom: 1px solid #1e2836;
  align-items: center;
  background: #101722;
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.dot-a {
  background: #ff5f57;
}

.dot-b {
  background: #febc2e;
}

.dot-c {
  background: #28c840;
}

.demo-preview-file {
  margin-left: 8px;
  color: #8b97a6;
  font-family: 'SFMono-Regular', ui-monospace, Menlo, Consolas, monospace;
  font-size: 11px;
}

.demo-preview-lang {
  margin-left: auto;
  padding: 1px 7px;
  border: 1px solid rgb(87 166 239 / 35%);
  border-radius: 999px;
  color: #57a6ef;
  font-family: 'SFMono-Regular', ui-monospace, Menlo, Consolas, monospace;
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.demo-preview-body {
  position: relative;
  padding: 14px 0 18px;
  background: #1e1e1e;
}

.demo-preview-lines {
  display: grid;
}

.demo-line {
  display: flex;
  gap: 14px;
  padding: 0 16px;
}

.demo-line .ln {
  width: 14px;
  color: #6e7681;
  font-family: 'SFMono-Regular', ui-monospace, Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 22px;
  text-align: right;
  user-select: none;
}

.demo-line code {
  color: #d4d4d4;
  font-family: 'SFMono-Regular', ui-monospace, Menlo, Consolas, monospace;
  font-size: 12.5px;
  line-height: 22px;
  white-space: pre;
}

.demo-line .kw {
  color: #569cd6;
}

.demo-line .tb {
  color: #57a6ef;
}

.demo-line .fd {
  color: #9cdcfe;
}

.demo-line .vr {
  color: #62d5f4;
}

.demo-line .nm {
  color: #b5cea8;
}

.demo-line .pn {
  color: #8b97a6;
}

.demo-preview-suggest {
  position: absolute;
  right: 22px;
  bottom: 12px;
  width: 218px;
  padding: 6px;
  border: 1px solid #454545;
  border-radius: 8px;
  background: #252526;
  box-shadow: 0 12px 28px rgb(0 0 0 / 40%);
}

.suggest-title {
  margin: 2px 6px 6px;
  color: #8b97a6;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.suggest-row {
  display: flex;
  gap: 7px;
  padding: 4px 6px;
  border-radius: 5px;
  align-items: center;
}

.suggest-row.selected {
  background: rgb(76 158 235 / 22%);
}

.suggest-name {
  color: #d4d4d4;
  font-family: 'SFMono-Regular', ui-monospace, Menlo, Consolas, monospace;
  font-size: 11.5px;
}

.suggest-row.selected .suggest-name {
  color: #eef2f7;
}

.suggest-detail {
  margin-left: auto;
  color: #6e7681;
  font-size: 10px;
}

.kind {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  flex-shrink: 0;
}

.kind-table {
  background: #57a6ef;
}

.kind-field {
  background: #62d5f4;
}

.kind-keyword {
  background: #b5cea8;
}

.demo-preview-caption {
  margin-top: 10px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.7;
  text-align: center;
}

.demo-preview-caption :deep(code) {
  color: var(--vp-code-color);
  background: var(--vp-code-bg);
}
</style>
