/**
 * 首页脚本：把 data.js 的已核实数据渲染到 index.html 预留的 section 容器。
 * 约束：不写死事实数字；事实卡没有的字段不编造；不写死色值，样式由 home.css 承担。
 */
import { SITE, SPIRIT, STATS, LANDMARKS, NEWS } from './data.js';
import { renderCard, renderSectionTitle, renderStatCard, formatPending } from './components.js';
import { mount } from './app.js';

/**
 * 副标题：逐字取自 docs/CONTENT.md「已核实事实卡 / 办学特色」一行。
 * 说明：CONTENT.md 当前没有单独的「导语」字段，故不自行撰写导语，直接引用该行已核实表述。
 */
const HERO_SUBTITLE = '以计量、标准、质量、市场监管和检验检疫为办学特色';

/** 来源角标 URL：逐字取自 CONTENT.md「办学特色」行的来源列 */
const FEATURE_SOURCE_URL = 'https://www.cjlu.edu.cn/zgjlj/xwz2025/xxzl1.htm';

/** 文化横条主张：逐字取自 CONTENT.md「办学特色」行 */
const CULTURE_CLAIM = '我国及世界唯一一所以计量命名的高校';

/** 首页展示的 4 项数据：键名对应 data.js 的 STATS，不在此处写任何数值 */
const HOME_STAT_KEYS = ['founded', 'teachingUnits', 'undergraduates', 'esi'];

/** 简单转义，避免文本破坏 DOM 结构 */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/** 内联 24px 线性 SVG 图标（箭头），stroke=currentColor，不用 emoji */
const ARROW_ICON = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

/** 外链图标 */
const EXTERNAL_ICON = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

/** 六宫格图标：24px 线性 SVG，逐个对应栏目语义 */
const QUICK_ICONS = {
  about: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h7a3 3 0 0 1 3 3v11a3 3 0 0 0-3-3H4z"/><path d="M20 5h-3a3 3 0 0 0-3 3v11a3 3 0 0 1 3-3h3z"/></svg>',
  culture: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>',
  colleges: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="4" width="7" height="7" rx="1"/><rect x="3" y="15" width="7" height="5" rx="1"/><rect x="14" y="15" width="7" height="5" rx="1"/></svg>',
  admissions: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7l8-4 8 4-8 4-8-4z"/><path d="M7 9v5c0 2 2.5 4 5 4s5-2 5-4V9"/><path d="M20 8v6"/></svg>',
  research: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="M15 15l5 5"/><path d="M7 10h6M10 7v6"/></svg>',
  life: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21c0-6 4-10 9-10 0 6-4 10-9 10z"/><path d="M12 21c0-6-4-10-9-10 0 6 4 10 9 10z"/><path d="M12 21V9"/></svg>'
};

/** 六宫格配置：标题与跳转目标均来自 SITE_MAP 的栏目清单，不引入事实数字 */
const QUICK_LINKS = [
  { key: 'about', title: '认识量大', desc: '学校总览、发展时间轴与一训三风', href: 'pages/about.html' },
  { key: 'culture', title: '计量文化', desc: '计量文化符号与计量博物馆入口', href: 'pages/culture.html' },
  { key: 'colleges', title: '学院专业', desc: '学院名录与学科专业集群入口', href: 'pages/colleges.html' },
  { key: 'admissions', title: '招生报考', desc: '招生网跳转与报考常见问题', href: 'pages/admissions.html' },
  { key: 'research', title: '科研平台', desc: '科研平台与代表性成果入口', href: 'pages/research.html' },
  { key: 'life', title: '校园生活', desc: '图书馆、书院、社团与校园景观', href: 'pages/life.html' }
];

/**
 * 地标缩略图：内联自绘 SVG，不引用 data.js 中尚未生成的 svg 文件名，避免 404。
 * 图形为装饰性示意图，不代表真实建筑形态。
 */
function landmarkThumb(index) {
  const motifs = [
    '<circle cx="80" cy="44" r="24"/><circle cx="80" cy="44" r="10"/><path d="M20 66h120"/>',
    '<rect x="48" y="24" width="64" height="52" rx="2"/><path d="M48 40h64M48 56h64M64 76V52h32v24"/>',
    '<circle cx="80" cy="50" r="26"/><path d="M54 50h52M80 24v52"/><path d="M66 30h28"/>',
    '<path d="M40 76V34l40-16 40 16v42z"/><path d="M56 76V48h48v28"/>',
    '<circle cx="80" cy="52" r="30"/><path d="M80 22v60M50 52h60"/>',
    '<rect x="36" y="38" width="88" height="38" rx="2"/><path d="M52 38V26h56v12M36 58h88"/>'
  ];
  return `<svg class="landmark-thumb" viewBox="0 0 160 90" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M0 80h160"/>${motifs[index % motifs.length]}
    <path d="M12 80v-6M32 80v-6M52 80v-6M72 80v-6M92 80v-6M112 80v-6M132 80v-6M152 80v-6"/>
  </svg>`;
}

/** 1. Hero：校训必须来自 SPIRIT.motto，副标题来自已核实事实卡 */
function renderHero() {
  return `
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="hero-inner">
    <div class="hero-content">
      <p class="hero-eyebrow">${esc(SITE.name)}<span class="hero-badge">非官方</span><span class="hero-abbr">简称${esc(SITE.shortName)}（${esc(SITE.abbr)}）</span></p>
      <h1 class="hero-title" id="hero-heading">${esc(SPIRIT.motto)}</h1>
      <p class="hero-subtitle">${esc(HERO_SUBTITLE)}</p>
      <p class="hero-source">导语来源：<a href="${esc(FEATURE_SOURCE_URL)}" target="_blank" rel="noopener noreferrer">已核实事实卡 · 办学特色（跳转官方站点）</a></p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="pages/about.html" aria-label="认识量大，查看学校总览">认识量大 ${ARROW_ICON}</a>
        <a class="btn btn-secondary" href="pages/campus.html" aria-label="校园导览，查看校园地标">校园导览 ${ARROW_ICON}</a>
      </div>
    </div>
    <div class="hero-scale" aria-hidden="true">
      <span class="hero-scale-label">阅读进度</span>
      <div class="hero-scale-track">
        <span class="hero-scale-ticks"></span>
        <span class="hero-vernier"></span>
      </div>
      <span class="hero-scale-end">基准</span>
    </div>
  </div>`;
}

/** 2. 数字看板：4 张卡，数值全部来自 STATS；待核项加角标且不填数字 */
function renderStats() {
  const selected = HOME_STAT_KEYS
    .map((key) => STATS.find((item) => item.key === key))
    .filter(Boolean);

  const cards = selected.map((item) => {
    const pending = /TODO\(待核\)/.test(String(item.value)) || /TODO\(待核\)/.test(String(item.note));
    return `<div class="stat-wrap">
      ${pending ? '<span class="stat-badge">待核</span>' : ''}
      ${renderStatCard({ value: item.value, label: item.label, note: item.note })}
    </div>`;
  }).join('');

  return `${renderSectionTitle({
    eyebrow: '数字看量大',
    title: '以刻度认识学校',
    desc: '数值取自已核实事实卡；口径冲突项不填数字，并标注待核。',
    moreHref: 'pages/about.html'
  })}<div class="stats-grid">${cards}</div>`;
}

/** 3. 六宫格快捷入口：统一使用 renderCard */
function renderQuickLinks() {
  const cards = QUICK_LINKS.map((item) => renderCard({
    title: item.title,
    desc: item.desc,
    href: item.href,
    icon: QUICK_ICONS[item.key]
  })).join('');

  return `${renderSectionTitle({ eyebrow: '快捷入口', title: '从这里开始' })}<div class="quick-grid">${cards}</div>`;
}

/** 4. 计量文化横条：主张与来源均逐字取自 CONTENT.md「办学特色」行 */
function renderCultureStrip() {
  return `
  <aside class="culture-strip" aria-label="计量文化横条">
    <img class="culture-ruler" src="assets/img/ruler-mark.svg" alt="" aria-hidden="true">
    <p class="culture-claim">${esc(CULTURE_CLAIM)}</p>
    <a class="culture-more" href="pages/culture.html" aria-label="了解计量文化">了解计量文化 ${ARROW_ICON}</a>
    <span class="source-badge">来源：<a href="${esc(FEATURE_SOURCE_URL)}" target="_blank" rel="noopener noreferrer">官网（跳转官方站点）</a></span>
  </aside>`;
}

/** 5. 新闻动态：3 条本站演示公告，显式标注「演示数据」 */
function renderNews() {
  const cards = NEWS.slice(0, 3).map((item) => renderCard({
    title: item.title,
    desc: item.summary,
    href: `pages/news-detail.html?id=${encodeURIComponent(item.id)}`,
    tag: item.demo ? '演示数据' : ''
  })).join('');

  return `${renderSectionTitle({
    eyebrow: '新闻动态',
    title: '本站公告',
    desc: '以下条目均为本站演示数据，不代表学校新闻、会议或活动。',
    moreHref: 'pages/news.html'
  })}<div class="news-grid">${cards}</div>`;
}

/** 风光带照片：只按地标名称匹配 assets/img 下已存在的本站自摄照片，其余地标保留自绘 SVG */
const LANDMARK_PHOTOS = {
  '日月湖': 'assets/img/sunmoon-lake.jpg',
  '逸夫图书馆': 'assets/img/library.jpg',
  '逸夫计量博物馆': 'assets/img/metrology-museum.jpg',
  '环宇楼': 'assets/img/huanyu-building.jpg',
  '嘉量大会堂': 'assets/img/jialiang-hall.jpg'
};

/** 6. 校园风光带：五处地标用自摄照片，其余用自绘 SVG 占位 */
function renderScenery() {
  const cards = LANDMARKS.map((item, index) => {
    const photo = LANDMARK_PHOTOS[item.name];
    const thumb = photo
      ? `<img class="landmark-thumb landmark-photo" src="${photo}" alt="${esc(item.name)}，本站作者自摄" loading="lazy" decoding="async">`
      : landmarkThumb(index);
    return `
    <article class="landmark-card">
      <a class="landmark-link" href="pages/campus.html" aria-label="${esc(item.name)}，查看校园导览">
        ${thumb}
        <span class="landmark-name">${esc(item.name)}</span>
        <span class="landmark-desc">${esc(item.desc)}</span>
      </a>
    </article>`;
  }).join('');

  const heading = renderSectionTitle({
    eyebrow: '校园风光',
    title: '校园风光带',
    desc: '未配照片的地标使用自绘示意图形；分区与介绍待补充。',
    moreHref: 'pages/campus.html'
  }).replace('</h2>', '</h2><p class="scenery-photo-note">照片由本站作者自摄</p>');

  return `${heading}<div class="scenery-track" role="region" aria-label="校园地标横向列表" tabindex="0">${cards}</div>`;
}

/** 7. 页脚上方的官方站点跳转区 */
function renderOfficialJump() {
  return `
  <p class="official-jump-title">以下为官方外部链接</p>
  <div class="official-jump-links">
    <a href="${esc(SITE.officialSite)}" target="_blank" rel="noopener noreferrer">学校官网（跳转官方站点）${EXTERNAL_ICON}</a>
    <a href="${esc(SITE.admissionsSite)}" target="_blank" rel="noopener noreferrer">招生网（跳转官方站点）${EXTERNAL_ICON}</a>
  </div>
  <p class="official-jump-note">本站为非官方展示站点，学校信息以以上官方站点为准。</p>`;
}

/** 游标卡尺刻度：滚动进度写入 CSS 变量；减少动效时完全静止 */
function initHeroScale() {
  const scale = document.querySelector('.hero-scale');
  if (!scale) return;

  const reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let ticking = false;

  const update = () => {
    if (reduceQuery && reduceQuery.matches) {
      scale.style.setProperty('--progress', '0');
      scale.classList.add('is-static');
      return;
    }
    scale.classList.remove('is-static');
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    scale.style.setProperty('--progress', progress.toFixed(4));
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  if (reduceQuery && typeof reduceQuery.addEventListener === 'function') {
    reduceQuery.addEventListener('change', update);
  }
}

/** 首页入口：由 index.html 在 initPage 之后调用 */
export function initHome() {
  mount('#hero', renderHero());
  mount('#stats', renderStats());
  mount('#quick-links', renderQuickLinks());
  mount('#culture', renderCultureStrip());
  mount('#news', renderNews());
  mount('#campus-scenery', renderScenery());
  mount('#official-jump', renderOfficialJump());
  initHeroScale();
}
