/**
 * 全站搜索 · 页面级脚本。
 * 读取 URL 参数 q，调用 search.js 的本地索引；结果文本由搜索层转义后再高亮，
 * 本文件只负责把安全的 HTML 片段挂到既有容器，不改写页面 HTML 结构与视觉样式。
 */
import { search } from './search.js';
import { renderCard, renderSectionTitle, renderEmptyState } from './components.js';
import { mount, getQueryParams, onQueryChange } from './app.js';

/** 相对路径前缀：根目录为空，pages/ 下为 ../ */
const base = (() => {
  const path = typeof window === 'undefined' ? '' : (window.location.pathname || '');
  return /\/pages\//.test(path) ? '../' : '';
})();

/** 简易转义，避免文本破坏 DOM 结构 */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/** 检索范围说明：与 search.js 的索引口径一致 */
const SCOPE = '检索范围：15 个页面标题 / 摘要 / 标签，以及学院、地标、文化条目、演示公告与时间轴节点。';

/** 1. 检索容器：原生 GET 表单，回车即跳转 search.html?q=xxx */
function renderEntry(query) {
  return `
    ${renderSectionTitle({
      eyebrow: '站内检索',
      title: '输入关键词',
      desc: '支持中文连续匹配、大小写不敏感与多关键词组合（空格分隔）。'
    })}
    <form class="search-form" role="search" aria-label="全站搜索" action="${esc(`${base}pages/search.html`)}" method="get">
      <label for="search-query">关键词</label>
      <div class="search-form-row">
        <input type="search" id="search-query" name="q" value="${esc(query)}" placeholder="输入标题、标签或摘要关键词" autocomplete="off">
        <button type="submit" class="search-btn">搜索</button>
      </div>
    </form>
    <p class="search-hint">${SCOPE}</p>`;
}

/** 单条结果：复用 card-link 既有样式；highlight / snippet 已由搜索层转义并加 <mark> */
function renderResult(item) {
  return `
    <li>
      <article class="card">
        <a class="card-link" href="${esc(item.url)}">
          <span class="card-head">
            <span class="card-title">${item.highlight}</span>
            <span class="card-tag">${esc(item.type)}</span>
          </span>
          <span class="card-desc">${item.snippet}</span>
          <span class="card-more">查看详情 <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
        </a>
      </article>
    </li>`;
}

/** 2. 结果区：计数、检索词回显、结果列表与无结果空状态 */
function renderResults(query) {
  const heading = renderSectionTitle({
    eyebrow: '结果列表',
    title: '搜索结果',
    desc: '关键词按标题 > 标签 > 摘要的优先级排序，命中处高亮显示。'
  });

  if (!query) {
    return `${heading}
      <div class="search-empty">
        ${renderEmptyState('输入关键词后显示检索结果。')}
        <p class="search-empty-link"><a href="${esc(`${base}index.html`)}">返回首页</a></p>
      </div>`;
  }

  const results = search(query);
  const echo = `
    <p class="search-hint" role="status" aria-live="polite">找到 ${results.length} 条结果</p>
    <p class="search-hint">检索词：<strong>${esc(query)}</strong></p>`;

  if (!results.length) {
    return `${heading}${echo}
      <div class="search-empty">
        ${renderEmptyState('没有匹配的结果，请尝试更短的关键词或更换表述。')}
        <p class="search-empty-link"><a href="${esc(`${base}index.html`)}">返回首页</a></p>
      </div>`;
  }

  return `${heading}${echo}<ul class="suggest-grid">${results.map(renderResult).join('')}</ul>`;
}

/** 按当前 URL 的 q 参数重绘检索区与结果区 */
function refresh() {
  const query = (getQueryParams().get('q') || '').trim();
  mount('#entry', renderEntry(query));
  mount('#results', renderResults(query));
  const input = document.querySelector('#search-query');
  if (input) input.value = query;
}

/** 页面初始化：读取 q 自动检索，并在浏览器前进 / 后退时同步 */
export function initSearchPage() {
  // 常用入口在检索过程中保持不变，只初始化一次
  mount('#suggest', mountSuggest());
  refresh();

  // 用事件委托绑定在持久容器上：即使刷新重绘了表单，输入即时预览仍然有效
  const entryContainer = document.querySelector('#entry');
  if (entryContainer) {
    entryContainer.addEventListener('input', (event) => {
      if (event.target && event.target.id === 'search-query') {
        mount('#results', renderResults(event.target.value.trim()));
      }
    });
  }

  onQueryChange(refresh);
}

/** 常用入口：沿用上一版已验收的入口清单，不在本步改动文案 */
function mountSuggest() {
  const entries = [
    { title: '认识量大', desc: '学校总览与发展时间轴。', href: 'about.html' },
    { title: '计量文化', desc: '计量符号与器物图鉴。', href: 'culture.html' },
    { title: '学院与专业', desc: '教学单位名录与筛选。', href: 'colleges.html' },
    { title: '科研与平台', desc: '已核实的科研平台信息。', href: 'research.html' },
    { title: '校园导览', desc: '自绘示意图与地标列表。', href: 'campus.html' },
    { title: '新闻动态', desc: '站点演示公告列表。', href: 'news.html' }
  ];
  return `
    ${renderSectionTitle({
      eyebrow: '常用入口',
      title: '先看看这些栏目',
      desc: '以下入口均可正常打开。'
    })}
    <ul class="suggest-grid">${entries.map((item) => `
      <li>${renderCard({ title: item.title, desc: item.desc, href: item.href })}</li>`).join('')}</ul>`;
}
