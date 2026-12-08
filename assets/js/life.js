/**
 * 校园生活 · 页面级脚本。
 * 地点名称从 data.js 的 LANDMARKS 按 id 取用，不自行编写景观名。
 * 开放时间、食堂名称、宿舍配置等事实卡未登记项一律 TODO(待核)，不作推测。
 * 文案为学生视角的编辑内容，克制描述，不代表学校发布。
 */
import { LANDMARKS } from './data.js';
import { renderSectionTitle, formatPending } from './components.js';
import { mount } from './app.js';

/** 按 id 取已核实地标名；取不到时留 TODO(待核)，不补写名称 */
function nameOf(id) {
  const item = LANDMARKS.find((landmark) => landmark.id === id);
  return item ? item.name : 'TODO(待核)';
}

const NAMES = {
  library: nameOf('yifu-library'),
  academy: nameOf('siliang-academy'),
  gym: nameOf('tianjian-xingjian-gym'),
  lake: nameOf('sunmoon-lake')
};

/** 自绘刻度装饰：仅用 currentColor，无外部资源、无 emoji */
function decoSvg() {
  return `
    <svg class="life-deco" viewBox="0 0 160 20" aria-hidden="true" focusable="false">
      <line class="deco-base" x1="0" y1="10" x2="160" y2="10"></line>
      <line class="deco-tick" x1="8" y1="4" x2="8" y2="16"></line>
      <line class="deco-tick" x1="36" y1="7" x2="36" y2="13"></line>
      <line class="deco-tick" x1="64" y1="4" x2="64" y2="16"></line>
      <line class="deco-tick" x1="92" y1="7" x2="92" y2="13"></line>
      <line class="deco-tick" x1="120" y1="4" x2="120" y2="16"></line>
      <line class="deco-tick" x1="152" y1="7" x2="152" y2="13"></line>
    </svg>`;
}

/** 七个板块的编辑内容：body 为感受描述，facts 为必须待核的设施细节 */
const BLOCKS = [
  {
    id: '#library',
    eyebrow: '校园生活 01',
    title: '图书馆',
    body: `${NAMES.library}的名称取自已核实事实卡。想安静看书时，这里通常是首先想到的地方；不同时间段的座位情况差别很大，本站不记录实时状态。`,
    facts: [
      ['开放时间', 'TODO(待核)'],
      ['入馆规则', 'TODO(待核)'],
      ['座位预约', 'TODO(待核)']
    ]
  },
  {
    id: '#academy',
    eyebrow: '校园生活 02',
    title: '思量书院',
    body: `${NAMES.academy}的名称取自已核实事实卡。本站没有收录活动安排，也不对其功能作推测，仅保留一个查看入口。`,
    facts: [
      ['活动安排', 'TODO(待核)'],
      ['空间使用规则', 'TODO(待核)'],
      ['联络方式', 'TODO(待核)']
    ]
  },
  {
    id: '#dormitory',
    eyebrow: '校园生活 03',
    title: '宿舍',
    body: '住宿是日常里稳定而少被写下的部分。本站不登记具体楼栋，也不描述房间条件。',
    facts: [
      ['宿舍区名称', 'TODO(待核)'],
      ['房间配置', 'TODO(待核)'],
      ['门禁与热水安排', 'TODO(待核)']
    ]
  },
  {
    id: '#canteen',
    eyebrow: '校园生活 04',
    title: '食堂',
    body: '饭点的人流，是校园里直观的时间刻度。本站不发布档口、价格或营业信息。',
    facts: [
      ['食堂名称', 'TODO(待核)'],
      ['营业时间', 'TODO(待核)'],
      ['支付方式', 'TODO(待核)']
    ]
  },
  {
    id: '#clubs',
    eyebrow: '校园生活 05',
    title: '社团',
    body: '社团信息以校内通知为准。本站不发布社团名单，也不对招新流程作描述。',
    facts: [
      ['社团名单', 'TODO(待核)'],
      ['招新安排', 'TODO(待核)'],
      ['活动场地', 'TODO(待核)']
    ]
  },
  {
    id: '#gym',
    eyebrow: '校园生活 06',
    title: '体育馆',
    body: `${NAMES.gym}的名称取自已核实事实卡。本站只保留名称，不收录开放与预约信息。`,
    facts: [
      ['开放时段', 'TODO(待核)'],
      ['预约方式', 'TODO(待核)'],
      ['场地项目', 'TODO(待核)']
    ]
  },
  {
    id: '#seasons',
    eyebrow: '校园生活 07',
    title: '日月湖四季',
    body: `${NAMES.lake}的名称取自已核实事实卡。本站目前只登记一张校园秋景照片，其余季节的影像 TODO(待核，需本站自摄补充)。`,
    facts: [
      ['景观维护信息', 'TODO(待核)'],
      ['游览提示', 'TODO(待核)'],
      ['四季影像', 'TODO(待核，需本站自摄补充)']
    ]
  }
];

/** 待核事实列表：dt/dd 语义，待核项灰化 */
function renderFacts(facts) {
  const rows = facts.map(([label, value]) => `
    <div>
      <dt>${label}</dt>
      <dd class="is-pending">${formatPending(value)}</dd>
    </div>`).join('');
  return `<dl class="life-facts">${rows}</dl>`;
}

/** 单个板块 */
function renderBlock(block) {
  return `
    ${renderSectionTitle({ eyebrow: block.eyebrow, title: block.title })}
    <div class="life-content">
      <div class="life-body">
        <p>${formatPending(block.body)}</p>
        ${decoSvg()}
      </div>
      ${renderFacts(block.facts)}
    </div>`;
}

/** 第七板块追加校园秋景照片与来源说明 */
function renderSeasonExtra() {
  return `
    <figure class="life-figure">
      <img src="../assets/img/autumn-road.jpg" alt="校园秋景，本站作者自摄" loading="lazy" decoding="async">
      <figcaption>校园秋景（本站作者自摄，不绑定具体地标）</figcaption>
    </figure>
    <details class="life-source">
      <summary>文案与素材说明</summary>
      <p>地点名称来自 docs/CONTENT.md 已核实事实卡「文化地标」行；照片为本站作者自摄并已授权本站使用，非学校官网或公众号图片；刻度装饰为页面内联自绘 SVG。</p>
      <p>相关入口：<a href="campus.html">校园导览</a>、<a href="calendar.html">校历与日历</a>。</p>
    </details>`;
}

/** 页面初始化：只渲染 main 内的七个 section */
export function initLife() {
  BLOCKS.forEach((block) => {
    const container = mount(block.id, renderBlock(block));
    if (container && block.id === '#seasons') {
      container.insertAdjacentHTML('beforeend', renderSeasonExtra());
    }
  });
}
