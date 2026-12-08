/**
 * 新闻详情 · 页面级脚本。
 * 只从 data.js 的 NEWS 按 id 取条目；id 缺失或不存在时显示友好空态。
 * 条目全部为演示数据，正文未收录，标注 TODO(待核) 而不编造。
 */
import { NEWS } from './data.js';
import { renderSectionTitle, renderEmptyState, formatPending } from './components.js';
import { mount } from './app.js';

const demoNotice = '以下为站点演示数据，非学校官方新闻。';

/** 简易转义，避免文本破坏 DOM 结构 */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/** 读取 URL 参数 id；无 window 时返回空串，便于脚本级校验 */
function readId() {
  if (typeof window === 'undefined' || !window.location) return '';
  const search = window.location.search || '';
  if (typeof URLSearchParams === 'undefined') return '';
  return new URLSearchParams(search).get('id') || '';
}

/** 空态：不回显未经转义的 id，只给出返回列表入口 */
function renderMissing() {
  const title = document.querySelector('#detail-title');
  if (title) title.textContent = '新闻详情';
  return `
    ${renderEmptyState('未找到对应的演示公告。请从新闻动态列表重新进入，或检查链接中的 id 参数。')}
    <p class="detail-back"><a href="news.html">返回新闻动态</a></p>`;
}

/** 详情主体：摘要来自 NEWS，正文标注待核 */
function renderDetail(item) {
  const title = document.querySelector('#detail-title');
  if (title) title.textContent = item.title;

  return `
    <p class="demo-notice" role="note">${demoNotice}</p>
    <article class="detail-article">
      <div class="detail-meta">
        <time datetime="${esc(item.date)}">${esc(item.date)}</time>
        <span class="card-tag">演示数据</span>
        <span class="detail-category">${esc(item.category)}</span>
      </div>
      <dl class="detail-facts">
        <div><dt>条目标识</dt><dd class="u-mono">${esc(item.id)}</dd></div>
        <div><dt>分类</dt><dd>${esc(item.category)}</dd></div>
        <div><dt>数据性质</dt><dd>演示数据（站点自制公告）</dd></div>
      </dl>
      <h2 class="detail-subtitle">摘要</h2>
      <p class="detail-summary">${esc(item.summary)}</p>
      <blockquote class="detail-placeholder">
        <p>${formatPending('TODO(待核)：演示条目未收录正文，本站不补写内容；需要学校信息请前往官方站点。')}</p>
        <footer>来源：data.js 的 NEWS（demo: true）。</footer>
      </blockquote>
      <p class="detail-back"><a href="news.html">返回新闻动态</a></p>
    </article>`;
}

/** 相关推荐：排除当前条目后取前两条，均为演示数据 */
function renderRelated(current) {
  const items = NEWS.filter((item) => item.id !== current.id).slice(0, 2);
  const cards = items.map((item) => `
    <li>
      <article class="related-card card">
        <div class="news-card-meta">
          <time datetime="${esc(item.date)}">${esc(item.date)}</time>
          <span class="card-tag">演示数据</span>
        </div>
        <h3 class="related-title"><a href="news-detail.html?id=${encodeURIComponent(item.id)}">${esc(item.title)}</a></h3>
        <p class="related-summary">${esc(item.summary)}</p>
      </article>
    </li>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '继续阅读',
      title: '相关推荐',
      desc: '以下两条同样取自 NEWS 演示数据，非学校官方新闻。'
    })}
    <ul class="related-grid">${cards}</ul>
    <p class="demo-notice" role="note">${demoNotice}</p>`;
}

/** 页面初始化：按 id 渲染详情或空态 */
export function initNewsDetail() {
  const id = readId();
  const item = NEWS.find((news) => news.id === id);

  if (!item) {
    mount('#detail', renderMissing());
    mount('#related', renderEmptyState('暂无相关推荐。'));
    return;
  }

  mount('#detail', renderDetail(item));
  mount('#related', renderRelated(item));
}
