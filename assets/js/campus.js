/**
 * 校园导览 · 页面级脚本。
 * 地标名称取自 data.js 的 LANDMARKS；分区与介绍沿用其占位值，不推测真实方位。
 * 所有照片为本站作者自摄；自绘 SVG 为抽象示意，不追求真实比例与地理方位。
 */
import { LANDMARKS, SITE } from './data.js';
import { renderCard, renderSectionTitle } from './components.js';
import { mount, getQueryParams, setQueryParams, onQueryChange } from './app.js';

/**
 * 地图热点坐标：仅用于抽象示意编排，不代表真实方位。
 * 东西区分区示意取自事实卡「校区地址」的西区/东区名称， hotspots 不据此判定归属。
 */
const MAP_POINTS = {
  'sunmoon-lake': { x: 300, y: 178 },
  'yifu-library': { x: 105, y: 92 },
  'yifu-metrology-museum': { x: 198, y: 92 },
  'jialiang-hall': { x: 88, y: 155 },
  'qiming-square': { x: 198, y: 155 },
  'huanyu-building': { x: 105, y: 220 },
  'xiangyu-building': { x: 198, y: 220 },
  'qiushi-south-building': { x: 88, y: 285 },
  'siliang-academy': { x: 198, y: 285 },
  'tianwen-science-museum': { x: 408, y: 92 },
  'tianjian-xingjian-gym': { x: 512, y: 92 },
  'taoye-pavilion': { x: 408, y: 160 },
  'wangshu-pavilion': { x: 512, y: 160 }
};

/** 自摄照片：前 5 张按地标匹配，autumn-road.jpg 作为校园秋景，不绑定具体地标 */
const PHOTOS = [
  { landmark: '日月湖', src: 'sunmoon-lake.jpg', alt: '日月湖，本站作者自摄', caption: '日月湖（本站作者自摄）' },
  { landmark: '逸夫图书馆', src: 'library.jpg', alt: '逸夫图书馆，本站作者自摄', caption: '逸夫图书馆（本站作者自摄）' },
  { landmark: '逸夫计量博物馆', src: 'metrology-museum.jpg', alt: '逸夫计量博物馆展厅，本站作者自摄', caption: '逸夫计量博物馆（本站作者自摄）' },
  { landmark: '环宇楼', src: 'huanyu-building.jpg', alt: '环宇楼，本站作者自摄', caption: '环宇楼（本站作者自摄）' },
  { landmark: '嘉量大会堂', src: 'jialiang-hall.jpg', alt: '嘉量大会堂，本站作者自摄', caption: '嘉量大会堂（本站作者自摄）' },
  { landmark: '', src: 'autumn-road.jpg', alt: '校园秋景，本站作者自摄', caption: '校园秋景（本站作者自摄，不绑定具体地标）' }
];

/** 推荐路线：仅示意编排，节点名称取自 LANDMARKS，不代表官方推荐路线 */
const ROUTES = [
  {
    title: '半日游',
    desc: '适合短时停留。路线为示意，非官方推荐；地标分区与方位待核。',
    stops: ['sunmoon-lake', 'yifu-library', 'yifu-metrology-museum', 'jialiang-hall']
  },
  {
    title: '一日游',
    desc: '适合较完整的校园走访。路线为示意，非官方推荐；地标分区与方位待核。',
    stops: ['sunmoon-lake', 'yifu-library', 'yifu-metrology-museum', 'huanyu-building', 'siliang-academy', 'tianjian-xingjian-gym']
  }
];

let selectedId = '';

/** 简易转义，避免文本破坏 DOM 结构 */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/** 按名称取对应自摄照片；无匹配时返回空 */
function photoFor(name) {
  return PHOTOS.find((photo) => photo.landmark === name) || null;
}

/** 1. 自绘校园示意图：东西区抽象分区、日月湖居中，明确标注非官方地图 */
function renderMapSvg() {
  const hotspots = LANDMARKS.map((item, index) => {
    const point = MAP_POINTS[item.id] || { x: 300, y: 180 };
    return `
      <g class="map-hotspot" data-id="${esc(item.id)}" role="button" tabindex="0" aria-label="查看地标：${esc(item.name)}">
        <title>${esc(item.name)}</title>
        <circle cx="${point.x}" cy="${point.y}" r="13"></circle>
        <text x="${point.x}" y="${point.y}" text-anchor="middle" dominant-baseline="central">${String(index + 1).padStart(2, '0')}</text>
      </g>`;
  }).join('');

  return `
    <svg class="campus-map" viewBox="0 0 600 360" role="group" aria-label="校园示意图·非官方地图，含 ${LANDMARKS.length} 个可聚焦地标热点">
      <title>校园示意图·非官方地图</title>
      <rect class="map-frame" x="1" y="1" width="598" height="358" rx="8"></rect>
      <line class="map-grid" x1="24" y1="120" x2="270" y2="120"></line>
      <line class="map-grid" x1="24" y1="250" x2="270" y2="250"></line>
      <line class="map-grid" x1="330" y1="120" x2="576" y2="120"></line>
      <line class="map-grid" x1="330" y1="250" x2="576" y2="250"></line>
      <rect class="map-zone" x="24" y="48" width="246" height="272" rx="8"></rect>
      <rect class="map-zone" x="330" y="48" width="246" height="272" rx="8"></rect>
      <text class="map-zone-label" x="36" y="72">西区（示意）</text>
      <text class="map-zone-label" x="342" y="72">东区（示意）</text>
      <ellipse class="map-lake" cx="300" cy="180" rx="46" ry="34"></ellipse>
      <text class="map-lake-label" x="300" y="226" text-anchor="middle">日月湖</text>
      ${hotspots}
      <text class="map-footnote" x="300" y="344" text-anchor="middle">示意图 · 非官方地图</text>
    </svg>`;
}

/** 地标详情侧栏：zone 为待核时显示「分区待核」，不推测归属 */
function renderLandmarkDetail(item) {
  const photo = photoFor(item.name);
  const zone = item.zone === '待核' ? '分区待核' : esc(item.zone);
  const figure = photo
    ? `<figure class="detail-figure">
         <img src="../assets/img/${esc(photo.src)}" alt="${esc(photo.alt)}" loading="lazy" decoding="async">
         <figcaption>${esc(photo.caption)}</figcaption>
       </figure>`
    : '';

  return `
    <article class="landmark-detail">
      <h3>${esc(item.name)}</h3>
      ${figure}
      <dl class="detail-list">
        <div><dt>分区</dt><dd class="is-pending">${zone}</dd></div>
        <div><dt>介绍</dt><dd>${esc(item.desc)}</dd></div>
      </dl>
      <p class="detail-source">名称来源：docs/CONTENT.md 已核实事实卡「文化地标」行；分区与介绍沿用数据层占位，待核。</p>
    </article>`;
}

/** 2. 地图与地标列表区块 */
function renderMapSection() {
  const choices = LANDMARKS.map((item, index) => `
    <li>
      <button type="button" class="landmark-choice" data-id="${esc(item.id)}" aria-pressed="false">
        <span class="choice-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <span>${esc(item.name)}</span>
      </button>
    </li>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '校园导览',
      title: '校园示意图与地标',
      desc: '示意图只表达空间编排关系，不追求真实比例。热点位置与地标分区均为示意，待核。'
    })}
    <div class="map-layout">
      <div class="map-stage">
        ${renderMapSvg()}
        <p class="map-hint">地图上的编号热点可点击，也可用 Tab 聚焦后按 Enter / 空格选择。</p>
      </div>
      <aside class="landmark-panel" id="landmark-panel" aria-live="polite" aria-label="地标详情">
        <p class="panel-hint">请选择一个热点或下方地标名称，查看地标卡片。</p>
      </aside>
    </div>
    <details class="map-details">
      <summary>示意图说明与数据来源</summary>
      <p>东西区抽象分区名称取自事实卡「校区地址」行；<abbr title="${esc(SITE.enName)}">${esc(SITE.abbr)}</abbr> 为非官方站点简称。图上文字为「示意图 · 非官方地图」，热点位置不代表真实方位，地标分区统一显示「分区待核」。</p>
    </details>
    <h3 class="landmark-list-title">地标列表</h3>
    <ul class="landmark-list">${choices}</ul>`;
}

/** 3. 自摄照片：5 张按地标匹配 + 1 张校园秋景，均标注本站作者自摄 */
function renderPhotos() {
  const figures = PHOTOS.map((photo) => `
    <figure class="photo-card">
      <img src="../assets/img/${esc(photo.src)}" alt="${esc(photo.alt)}" loading="lazy" decoding="async">
      <figcaption>${esc(photo.caption)}</figcaption>
    </figure>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '实景照片',
      title: '校园风光',
      desc: '以下照片均为本站作者自摄；仅登记来源，不代表学校官方发布。'
    })}
    <div class="photo-grid">${figures}</div>`;
}

/** 4. 推荐路线：用 renderCard 风格串联节点，明确「路线为示意」 */
function renderRoutes() {
  const blocks = ROUTES.map((route) => {
    const stops = route.stops.map((id) => LANDMARKS.find((item) => item.id === id)).filter(Boolean);
    const steps = stops.map((item) => `
      <li class="route-step">
        ${renderCard({ title: item.name, desc: '路线节点（示意）' })}
      </li>`).join('');

    return `
      <article class="route-card">
        <h3>${esc(route.title)}</h3>
        <p class="route-caveat">${esc(route.desc)}</p>
        <ol class="route-steps">${steps}</ol>
      </article>`;
  }).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '游览建议',
      title: '推荐游览路线',
      desc: '半日游与一日游两条示意编排，节点名称均取自地标点数据。'
    })}
    <div class="route-grid">${blocks}</div>`;
}

/** 同步热点与列表的选中态，并更新侧栏详情；updateUrl 为 false 时用于历史恢复 */
function selectLandmark(id, updateUrl = true) {
  const item = LANDMARKS.find((landmark) => landmark.id === id);
  if (!item) return;

  selectedId = id;
  document.querySelectorAll('.map-hotspot').forEach((node) => {
    node.classList.toggle('is-active', node.dataset.id === id);
    node.setAttribute('aria-pressed', String(node.dataset.id === id));
  });
  document.querySelectorAll('.landmark-choice').forEach((node) => {
    node.setAttribute('aria-pressed', String(node.dataset.id === id));
  });

  const panel = document.querySelector('#landmark-panel');
  if (panel) panel.innerHTML = renderLandmarkDetail(item);

  if (updateUrl) setQueryParams({ id }, 'push');
}

/** 绑定热点点击、键盘操作与地标列表点击 */
function bindMapEvents() {
  const map = document.querySelector('.campus-map');
  if (map) {
    map.addEventListener('click', (event) => {
      const hotspot = event.target.closest('.map-hotspot');
      if (hotspot) selectLandmark(hotspot.dataset.id);
    });
    map.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const hotspot = event.target.closest('.map-hotspot');
      if (!hotspot) return;
      event.preventDefault();
      selectLandmark(hotspot.dataset.id);
    });
  }

  document.querySelectorAll('.landmark-choice').forEach((button) => {
    button.addEventListener('click', () => selectLandmark(button.dataset.id));
  });
}

/** 页面初始化：只渲染 main 内的三个 section */
export function initCampus() {
  mount('#map', renderMapSection());
  mount('#photos', renderPhotos());
  mount('#routes', renderRoutes());
  bindMapEvents();

  // 读取 URL 中的 id；无效或缺失时回落到第一个地标，避免侧栏空白
  const requestedId = getQueryParams().get('id') || '';
  const valid = LANDMARKS.some((landmark) => landmark.id === requestedId);
  const initialId = valid ? requestedId : (LANDMARKS.length ? LANDMARKS[0].id : '');
  if (initialId) selectLandmark(initialId, false);
  if (initialId) setQueryParams({ id: initialId }, 'replace');

  // 浏览器前进 / 后退：按 URL 恢复选中地标，不再写入历史
  onQueryChange(() => {
    const nextId = getQueryParams().get('id') || '';
    const target = LANDMARKS.some((landmark) => landmark.id === nextId)
      ? nextId
      : (LANDMARKS.length ? LANDMARKS[0].id : '');
    if (target) selectLandmark(target, false);
  });
}
