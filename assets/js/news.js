/**
 * 新闻动态 · 页面级脚本。
 * 条目全部取自 data.js 的 NEWS；每条都带 demo:true，页面上保留「演示数据」标签。
 * 本站不转载学校新闻；列表顶部固定提示演示属性。
 */
import { NEWS } from './data.js';
import { renderSectionTitle, renderEmptyState } from './components.js';
import { mount, getQueryParams, setQueryParams, onQueryChange } from './app.js';

const PAGE_SIZE = 4;
const CATEGORIES = ['全部', ...Array.from(new Set(NEWS.map((item) => item.category)))];

let currentCategory = '全部';
let currentQuery = '';
let currentPage = 1;

/** 简易转义，避免文本破坏 DOM 结构 */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/** 从 URL 读取 category / q / page，非法值回落到默认状态 */
function readStateFromUrl() {
  const params = getQueryParams();
  const category = params.get('category') || '全部';
  currentCategory = CATEGORIES.includes(category) ? category : '全部';
  currentQuery = (params.get('q') || '').trim();
  const page = Number.parseInt(params.get('page') || '1', 10);
  currentPage = Number.isFinite(page) && page > 0 ? page : 1;
}

/** 把分类、关键词与页码写回 URL；首项默认值从 URL 中省略 */
function syncUrl(mode = 'push') {
  setQueryParams({
    category: currentCategory === '全部' ? '' : currentCategory,
    q: currentQuery,
    page: currentPage === 1 ? '' : currentPage
  }, mode);
}

/** 按分类与关键词过滤；关键词匹配标题与摘要 */
function filteredNews() {
  return NEWS.filter((item) => {
    const categoryMatched = currentCategory === '全部' || item.category === currentCategory;
    const query = currentQuery.toLowerCase();
    const keywordMatched = !query
      || item.title.toLowerCase().includes(query)
      || item.summary.toLowerCase().includes(query);
    return categoryMatched && keywordMatched;
  });
}

/** 1. 筛选栏：fieldset/legend + 分类按钮 + 搜索框 */
function renderFilters() {
  const buttons = CATEGORIES.map((option) => `
    <button type="button" class="filter-btn" data-category="${esc(option)}" aria-pressed="${option === currentCategory}">${esc(option)}</button>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '演示公告',
      title: '筛选与查找',
      desc: '数据取自 data.js 的 NEWS；本站不发布学校官方新闻。'
    })}
    <div class="news-filter-bar">
      <fieldset class="news-filter-group">
        <legend>按分类筛选</legend>
        <div class="filter-buttons">${buttons}</div>
      </fieldset>
      <div class="news-search-field">
        <label for="news-search">关键词过滤</label>
        <input type="search" id="news-search" value="${esc(currentQuery)}" placeholder="输入标题或摘要关键词" autocomplete="off">
      </div>
    </div>
    <p class="result-count" id="result-count" role="status" aria-live="polite"></p>`;
}

/** 2. 单张演示卡片：保留演示数据标签与 time 语义 */
function renderNewsCard(item) {
  const href = `news-detail.html?id=${encodeURIComponent(item.id)}`;
  return `
    <article class="news-card card">
      <div class="news-card-meta">
        <time datetime="${esc(item.date)}">${esc(item.date)}</time>
        <span class="card-tag">演示数据</span>
        <span class="news-category">${esc(item.category)}</span>
      </div>
      <h3 class="news-card-title"><a href="${esc(href)}">${esc(item.title)}</a></h3>
      <p class="news-card-summary">${esc(item.summary)}</p>
      <a class="card-more" href="${esc(href)}">查看详情 <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
    </article>`;
}

/** 列表：顶部固定演示提示；空结果走公共空状态 */
function renderList(list, totalPages) {
  const notice = '<p class="demo-notice" role="note">以下为站点演示数据，非学校官方新闻。</p>';
  if (!list.length) {
    return `${notice}${renderEmptyState('没有匹配的演示公告，请调整分类或关键词。')}`;
  }
  const cards = list.map((item) => `<li>${renderNewsCard(item)}</li>`).join('');
  return `${notice}<ul class="news-grid">${cards}</ul><p class="page-status">第 ${currentPage} / ${totalPages} 页</p>`;
}

/** 3. 分页控件：按钮式，当前页 aria-current */
function renderPagination(totalPages) {
  if (totalPages <= 1) return '<p class="pagination-note">当前筛选结果不足一页，无需翻页。</p>';
  const buttons = [];
  buttons.push(`<li><button type="button" class="page-btn" data-page="${currentPage - 1}"${currentPage === 1 ? ' disabled' : ''}>上一页</button></li>`);
  for (let page = 1; page <= totalPages; page += 1) {
    buttons.push(`<li><button type="button" class="page-btn" data-page="${page}"${page === currentPage ? ' aria-current="page"' : ''}>${page}</button></li>`);
  }
  buttons.push(`<li><button type="button" class="page-btn" data-page="${currentPage + 1}"${currentPage === totalPages ? ' disabled' : ''}>下一页</button></li>`);
  return `<nav class="pagination" aria-label="演示公告分页"><ul>${buttons.join('')}</ul></nav>`;
}

/** 重算分页并重绘列表、计数与分页区 */
function updateResults() {
  const list = filteredNews();
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  if (currentPage > totalPages) currentPage = totalPages;
  const pageItems = list.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  mount('#result-count', `匹配 ${list.length} / ${NEWS.length} 条演示公告`);
  mount('#list', renderList(pageItems, totalPages));
  mount('#pagination', renderPagination(totalPages));
}

/** 绑定分类、关键词与分页事件 */
function bindEvents() {
  document.querySelectorAll('.filter-btn').forEach((button) => {
    button.addEventListener('click', () => {
      currentCategory = button.dataset.category;
      currentPage = 1;
      document.querySelectorAll('.filter-btn').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      updateResults();
      syncUrl('push');
    });
  });

  const input = document.querySelector('#news-search');
  if (input) {
    input.addEventListener('input', () => {
      currentQuery = input.value.trim();
      currentPage = 1;
      updateResults();
      syncUrl('replace');
    });
    input.addEventListener('change', () => {
      currentQuery = input.value.trim();
      currentPage = 1;
      updateResults();
      syncUrl('push');
    });
  }

  document.querySelector('#pagination').addEventListener('click', (event) => {
    const button = event.target.closest('.page-btn');
    if (!button || button.disabled) return;
    currentPage = Number(button.dataset.page);
    updateResults();
    syncUrl('push');
  });
}

/** 页面初始化：只渲染 main 内的三个 section */
export function initNews() {
  readStateFromUrl();
  mount('#filters', renderFilters());
  updateResults();
  syncUrl('replace');
  bindEvents();

  // 浏览器前进 / 后退：重读 URL 恢复分类、关键词与页码
  onQueryChange(() => {
    readStateFromUrl();
    mount('#filters', renderFilters());
    updateResults();
  });
}
