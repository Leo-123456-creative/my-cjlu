/**
 * 404 · 页面级脚本。
 * 计量主题：仪表指针越过量程刻度，仅作自绘装饰，不含外部资源与 emoji。
 * 提供返回首页与站内搜索两个入口，并列出常用栏目。
 */
import { renderSectionTitle, renderCard } from './components.js';
import { mount } from './app.js';

/** 自绘仪表：指针越过刻度末端，图内文字为「超出量程」 */
function meterSvg() {
  return `
    <svg class="meter-svg" viewBox="0 0 320 180" role="img" aria-label="仪表指针越过量程刻度，示意页面未找到">
      <title>仪表指针越过量程刻度</title>
      <path class="meter-arc" d="M40 140 A120 120 0 0 1 280 140"></path>
      <line class="meter-tick" x1="58" y1="112" x2="76" y2="104"></line>
      <line class="meter-tick" x1="96" y1="72" x2="110" y2="84"></line>
      <line class="meter-tick" x1="160" y1="56" x2="160" y2="76"></line>
      <line class="meter-tick" x1="224" y1="72" x2="210" y2="84"></line>
      <line class="meter-tick" x1="262" y1="112" x2="244" y2="104"></line>
      <line class="meter-needle" x1="160" y1="140" x2="262" y2="60"></line>
      <circle class="meter-hub" cx="160" cy="140" r="6"></circle>
      <text class="meter-label" x="160" y="168" text-anchor="middle">超出量程</text>
    </svg>`;
}

/** 1. 错误提示 */
function renderError() {
  return `
    <div class="error-layout">
      <div class="error-copy">
        ${renderSectionTitle({
          eyebrow: '404 · 未找到',
          title: '量程之外',
          desc: '本站是一处非官方展示站点，并非所有地址都有对应页面。'
        })}
        <p>建议先确认链接是否完整；如果只记得栏目名称，可以用站内搜索入口继续查找。</p>
      </div>
      <div class="error-figure">${meterSvg()}</div>
    </div>`;
}

/** 2. 返回首页与站内搜索 */
function renderActions() {
  return `
    <ul class="error-actions">
      <li>${renderCard({ title: '返回首页', desc: '从站点首页重新开始浏览。', href: 'index.html' })}</li>
      <li>${renderCard({ title: '站内搜索', desc: '打开全站搜索入口，按标题、标签与摘要检索全站内容。', href: 'pages/search.html' })}</li>
    </ul>`;
}

/** 3. 常用栏目 */
function renderSuggest() {
  const entries = [
    { title: '校园导览', desc: '自绘示意图与地标列表。', href: 'pages/campus.html' },
    { title: '校园生活', desc: '学生视角的日常片段。', href: 'pages/life.html' },
    { title: '新闻动态', desc: '站点演示公告列表。', href: 'pages/news.html' },
    { title: '服务大厅', desc: '常用入口分组整理。', href: 'pages/services.html' },
    { title: '关于本站', desc: '声明、来源与反馈入口。', href: 'pages/contact.html' },
    { title: '校历与日历', desc: '学期节点示意，非官方校历。', href: 'pages/calendar.html' }
  ];
  return `
    ${renderSectionTitle({
      eyebrow: '继续浏览',
      title: '常用栏目',
      desc: '以下入口均可正常打开。'
    })}
    <ul class="suggest-grid">${entries.map((item) => `
      <li>${renderCard({ title: item.title, desc: item.desc, href: item.href })}</li>`).join('')}</ul>`;
}

/** 页面初始化：只渲染 main 内的三个 section */
export function initNotFound() {
  mount('#error', renderError());
  mount('#actions', renderActions());
  mount('#suggest', renderSuggest());
}
