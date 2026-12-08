/**
 * 校历与日历 · 页面级脚本。
 * 学期节点为结构示意，不写任何具体真实日期；未登记项统一 TODO(待核)。
 * 所有时间信息以学校通知为准，本站不发布校历。
 */
import { renderSectionTitle, formatPending } from './components.js';
import { mount } from './app.js';

/** 学期阶段：仅表达先后关系，不含日期 */
const STAGES = [
  {
    step: '01',
    title: '学期开始阶段',
    desc: '教学准备与课程开展的顺序示意；本站不对应具体日期。',
    pending: [['具体日期', 'TODO(待核)'], ['报到与注册安排', 'TODO(待核)']]
  },
  {
    step: '02',
    title: '教学进行阶段',
    desc: '常规教学的顺序示意；课程与节假日安排以学校通知为准。',
    pending: [['教学周数', 'TODO(待核)'], ['节假日安排', 'TODO(待核)']]
  },
  {
    step: '03',
    title: '复习与考核阶段',
    desc: '复习与考核的先后示意；本站不发布考试日程。',
    pending: [['考核时间', 'TODO(待核)'], ['成绩发布安排', 'TODO(待核)']]
  },
  {
    step: '04',
    title: '学期结束阶段',
    desc: '学期收尾的顺序示意；假期与返校安排以学校通知为准。',
    pending: [['放假日期', 'TODO(待核)'], ['返校日期', 'TODO(待核)']]
  }
];

/** 日程卡片：字段全部待核，不填推测值 */
const AGENDA = [
  {
    title: '教学日程',
    desc: '用于记录学期内的教学节点；本站没有取得校历稿源。',
    rows: [['起止时间', 'TODO(待核)'], ['发布单位', 'TODO(待核)']]
  },
  {
    title: '考核日程',
    desc: '用于记录复习与考核节点；具体安排以学校通知为准。',
    rows: [['考核时间', 'TODO(待核)'], ['查询入口', 'TODO(待核)']]
  },
  {
    title: '假期与返校',
    desc: '用于记录假期与返校节点；本站不发布任何具体日期。',
    rows: [['放假时间', 'TODO(待核)'], ['返校时间', 'TODO(待核)']]
  }
];

/** 简易转义，避免文本破坏 DOM 结构 */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/** 自绘刻度轴装饰：仅用 currentColor，无外部资源 */
function scaleSvg() {
  return `
    <svg class="scale-deco" viewBox="0 0 240 24" aria-hidden="true" focusable="false">
      <line class="scale-base" x1="0" y1="12" x2="240" y2="12"></line>
      <line class="scale-tick" x1="12" y1="4" x2="12" y2="20"></line>
      <line class="scale-tick" x1="72" y1="7" x2="72" y2="17"></line>
      <line class="scale-tick" x1="132" y1="4" x2="132" y2="20"></line>
      <line class="scale-tick" x1="192" y1="7" x2="192" y2="17"></line>
      <line class="scale-tick" x1="228" y1="4" x2="228" y2="20"></line>
    </svg>`;
}

/** 待核字段列表 */
function renderRows(rows) {
  return `
    <dl class="calendar-facts">${rows.map(([label, value]) => `
      <div><dt>${esc(label)}</dt><dd class="is-pending">${formatPending(value)}</dd></div>`).join('')}
    </dl>`;
}

/** 1. 顶部提示：逐字包含非官方校历说明 */
function renderNotice() {
  return `
    <blockquote class="calendar-notice">
      <p>示意内容，非官方校历，请以学校通知为准。</p>
      <footer>本站不写具体真实日期；需要安排请查看学校官方发布。</footer>
    </blockquote>
    ${scaleSvg()}`;
}

/** 2. 学期节点时间轴：ol/li 表顺序，不出现 time 元素与日期 */
function renderTimeline() {
  const items = STAGES.map((stage) => `
    <li class="stage-item">
      <article class="stage-card">
        <p class="stage-index" aria-hidden="true">${esc(stage.step)}</p>
        <h3 class="stage-title">${esc(stage.title)}</h3>
        <p class="stage-desc">${esc(stage.desc)}</p>
        ${renderRows(stage.pending)}
      </article>
    </li>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '学期节点',
      title: '示意时间轴',
      desc: '以下四个节点只表达先后顺序，不对应真实日期；具体时间待核。'
    })}
    <ol class="stage-list">${items}</ol>`;
}

/** 3. 日程卡片 */
function renderAgenda() {
  const cards = AGENDA.map((item) => `
    <li>
      <article class="agenda-card">
        <h3>${esc(item.title)}</h3>
        <p class="agenda-desc">${esc(item.desc)}</p>
        ${renderRows(item.rows)}
      </article>
    </li>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '日程占位',
      title: '日程卡片',
      desc: '本站没有取得校历稿源，卡片仅保留字段结构，取值全部待核。'
    })}
    <ul class="agenda-grid">${cards}</ul>
    <p class="calendar-links">相关入口：<a href="life.html">校园生活</a>、<a href="campus.html">校园导览</a>。</p>`;
}

/** 页面初始化：只渲染 main 内的三个 section */
export function initCalendar() {
  mount('#notice', renderNotice());
  mount('#timeline', renderTimeline());
  mount('#agenda', renderAgenda());
}
