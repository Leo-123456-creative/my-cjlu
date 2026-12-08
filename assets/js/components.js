/**
 * 公共组件：统一返回 HTML 字符串，由页面脚本挂载到指定容器。
 * 约束：不写死色值，只用 tokens.css 变量与 components.css 类名；
 * 可点击元素均有可访问名称；外链一律带 rel="noopener noreferrer" target="_blank"。
 */
import { SITE } from './data.js';

/** 根据当前页面位置推断相对路径前缀：站点根目录为空，pages/ 下页面为 ../
 *  这样同一套组件在首页与子页面都能正确跳转，无需页面传参。 */
const base = (() => {
  const path = typeof window === 'undefined' ? '' : window.location.pathname;
  return /\/pages\//.test(path) ? '../' : '';
})();

/** 外链统一属性 */
const externalAttrs = 'target="_blank" rel="noopener noreferrer"';

/** 内联 SVG 图标库：24px 线性，stroke=currentColor，不用 emoji */
const ICONS = {
  logo: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18"/><path d="M6 9v6M10 9v6M14 9v6M18 9v6"/></svg>',
  search: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  moon: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 15.5A8.5 8.5 0 1 1 8.5 4a7 7 0 0 0 11.5 11.5z"/></svg>',
  sun: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',
  menu: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  external: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  arrowRight: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  arrowUp: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V5M6 11l6-6 6 6"/></svg>',
  empty: '<svg class="icon empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></svg>'
};

/** 取图标：允许调用方传 SVG 字符串，未匹配时回退到箭头 */
function icon(name) {
  if (typeof name === 'string' && name.trim().startsWith('<svg')) return name;
  return ICONS[name] || ICONS.arrowRight;
}

/** 简易转义，避免文本破坏 DOM 结构 */
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/**
 * 待核标记正则：匹配 TODO(待核)、TODO(待核，原因) 及其后的中文冒号。
 * 括号内的补充原因作为角标 title，不在正文里留下半截句子。
 */
const TODO_RE = /TODO\(待核(?:[，,]([^)]*))?\)[：:]?/g;

/**
 * 统一的待核角标：灰色小角标，文案固定为「待核」。
 * @param {string} reason 角标 title，说明待核原因
 * @returns {string} HTML 字符串
 */
export function renderPendingBadge(reason = '') {
  const title = reason ? ` title="${escapeHtml(reason)}"` : '';
  return `<span class="todo-badge"${title}>待核</span>`;
}

/**
 * 把文本中任意位置的 TODO(待核…) 统一替换为灰色「待核」角标，
 * 其余文字保持原样并先做 HTML 转义。避免把半截 TODO 字符串直接展示给访客。
 * @param {string} value 原始文本（可能来自 data.js 的占位值）
 * @returns {string} 安全的 HTML 片段
 */
export function formatPending(value) {
  return escapeHtml(String(value ?? '')).replace(TODO_RE, (_, reason) => renderPendingBadge(reason || ''));
}

/** 是否外链 */
function isExternal(href) {
  return /^https?:\/\//i.test(String(href || ''));
}

/** 主导航 6 项。按本步修正：认识量大下拉改为 about.html 页内锚点，
 *  不再指向 culture.html（第 2 项已独立指向 culture.html）。 */
const NAV_ITEMS = [
  {
    key: 'about', label: '认识量大', href: `${base}pages/about.html`,
    children: [
      { label: '学校总览', href: `${base}pages/about.html#overview` },
      { label: '发展时间轴', href: `${base}pages/about.html#timeline` },
      { label: '一训三风', href: `${base}pages/about.html#spirit` }
    ]
  },
  { key: 'culture', label: '计量文化', href: `${base}pages/culture.html` },
  {
    key: 'colleges', label: '学院与专业', href: `${base}pages/colleges.html`,
    children: [{ label: '招生与报考', href: `${base}pages/admissions.html` }]
  },
  { key: 'research', label: '科研与平台', href: `${base}pages/research.html` },
  {
    key: 'campus', label: '校园生活', href: `${base}pages/campus.html`,
    children: [
      { label: '校园生活', href: `${base}pages/life.html` },
      { label: '校历与日历', href: `${base}pages/calendar.html` }
    ]
  },
  {
    key: 'news', label: '资讯服务', href: `${base}pages/news.html`,
    children: [
      { label: '服务大厅', href: `${base}pages/services.html` },
      { label: '关于本站', href: `${base}pages/contact.html` }
    ]
  }
];

/** 页脚分组，按 SITE_MAP 第四部分 */
const FOOTER_GROUPS = [
  {
    title: '学校概况',
    links: [
      { label: '认识量大', href: `${base}pages/about.html` },
      { label: '计量文化', href: `${base}pages/culture.html` }
    ]
  },
  {
    title: '教学与科研',
    links: [
      { label: '学院与专业', href: `${base}pages/colleges.html` },
      { label: '招生与报考', href: `${base}pages/admissions.html` },
      { label: '科研与平台', href: `${base}pages/research.html` }
    ]
  },
  {
    title: '校园生活',
    links: [
      { label: '校园导览', href: `${base}pages/campus.html` },
      { label: '校园生活', href: `${base}pages/life.html` },
      { label: '校历与日历', href: `${base}pages/calendar.html` }
    ]
  },
  {
    title: '资讯与服务',
    links: [
      { label: '新闻动态', href: `${base}pages/news.html` },
      { label: '服务大厅', href: `${base}pages/services.html` },
      { label: '全站搜索', href: `${base}pages/search.html` },
      { label: '关于本站', href: `${base}pages/contact.html` }
    ]
  }
];

/**
 * 渲染头部：桌面主导航、移动端汉堡菜单、搜索入口、暗色切换、当前页高亮。
 * @param {string} activeKey 当前栏目 key，与 NAV_ITEMS 的 key 对应
 * @returns {string} HTML 字符串
 */
export function renderHeader(activeKey = '') {
  const navItems = NAV_ITEMS.map((item) => {
    const active = item.key === activeKey;
    const currentAttr = active ? ' aria-current="page"' : '';
    const itemClass = `nav-item${active ? ' is-active' : ''}`;
    const dropdown = item.children && item.children.length
      ? `<ul class="nav-dropdown">${item.children.map((child) => `
        <li><a class="nav-dropdown-link" href="${escapeHtml(child.href)}">${escapeHtml(child.label)}</a></li>`).join('')}</ul>`
      : '';
    return `
        <li class="${itemClass}">
          <a class="nav-link${active ? ' is-active' : ''}" href="${escapeHtml(item.href)}"${currentAttr}>${escapeHtml(item.label)}</a>
          ${dropdown}
        </li>`;
  }).join('');

  return `
  <div class="header-inner container">
    <a class="site-logo" href="${base}index.html" aria-label="我的大学，返回首页">
      <span class="site-logo-mark" aria-hidden="true">${icon('logo')}</span>
      <span class="site-logo-text">我的大学</span>
      <span class="site-logo-sub">中国计量大学 · 非官方</span>
    </a>

    <nav class="site-nav" id="site-nav" aria-label="主导航">
      <ul class="nav-list">${navItems}
      </ul>
    </nav>

    <div class="header-actions">
      <form class="header-search" role="search" aria-label="全站搜索" action="${base}pages/search.html" method="get">
        <label class="u-visually-hidden" for="header-search-q">全站搜索关键词</label>
        <input type="search" id="header-search-q" name="q" placeholder="站内搜索" autocomplete="off">
        <button class="icon-btn" type="submit" aria-label="提交全站搜索">${icon('search')}</button>
      </form>
      <button class="icon-btn theme-toggle" type="button" aria-label="切换到暗色模式" aria-pressed="false">${icon('moon')}</button>
      <button class="icon-btn menu-toggle" type="button" aria-label="打开导航菜单" aria-expanded="false" aria-controls="site-nav">${icon('menu')}</button>
    </div>
  </div>`;
}

/**
 * 渲染面包屑。最后一项视为当前页，输出纯文本不可点击。
 * @param {Array<{label:string, href?:string}>} items 面包屑节点
 * @returns {string} HTML 字符串；首页与 404 传空数组，返回空串
 */
export function renderBreadcrumb(items = []) {
  if (!Array.isArray(items) || items.length === 0) return '';
  const nodes = items.map((item, index) => {
    const isLast = index === items.length - 1;
    const label = escapeHtml(item.label);
    return isLast
      ? `<li class="breadcrumb-item is-current" aria-current="page">${label}</li>`
      : `<li class="breadcrumb-item"><a href="${escapeHtml(item.href || `${base}index.html`)}">${label}</a></li>`;
  }).join(`<li class="breadcrumb-sep" aria-hidden="true">/</li>`);
  return `<nav class="breadcrumb" aria-label="面包屑导航"><ol class="breadcrumb-list">${nodes}</ol></nav>`;
}

/**
 * 渲染页脚：分组链接、官方入口外链提示、免责声明逐字使用 SITE.disclaimer、年份与邮箱取自 SITE。
 * @returns {string} HTML 字符串
 */
export function renderFooter() {
  const groups = FOOTER_GROUPS.map((group) => `
      <div class="footer-group">
        <h3 class="footer-group-title">${escapeHtml(group.title)}</h3>
        <ul>${group.links.map((link) => `
          <li><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></li>`).join('')}
        </ul>
      </div>`).join('');

  return `
  <div class="footer-inner container">
    <div class="footer-brand">
      <span class="footer-brand-name">${escapeHtml(SITE.name)}</span>
      <p class="footer-brand-note">非官方校情展示与校园导览站点</p>
    </div>
    <div class="footer-groups">${groups}
      <div class="footer-group">
        <h3 class="footer-group-title">官方站点</h3>
        <ul>
          <li><a href="${escapeHtml(SITE.officialSite)}" ${externalAttrs}>学校官网<span class="external-hint">（跳转官方站点）</span>${icon('external')}</a></li>
          <li><a href="${escapeHtml(SITE.admissionsSite)}" ${externalAttrs}>招生网<span class="external-hint">（跳转官方站点）</span>${icon('external')}</a></li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer-disclaimer container">
    <p>${escapeHtml(SITE.disclaimer)}</p>
  </div>
  <div class="footer-bottom container">
    <span>© <span data-footer-year>${SITE.year}</span> 我的大学 · 学生作品（非官方）</span>
    <span>联系邮箱：<a href="mailto:${escapeHtml(SITE.email)}">${escapeHtml(SITE.email)}</a></span>
  </div>`;
}

/**
 * 渲染卡片。href 为 http(s) 时自动按外链规范输出。
 * @param {{title:string, desc?:string, href?:string, tag?:string, icon?:string}} config
 * @returns {string} HTML 字符串
 */
export function renderCard({ title, desc = '', href = '', tag = '', icon: iconName = '' } = {}) {
  const external = isExternal(href);
  const attrs = external ? externalAttrs : '';
  const hint = external ? `<span class="external-hint">（跳转官方站点）</span>${icon('external')}` : '';
  const tagHtml = tag ? `<span class="card-tag">${escapeHtml(tag)}</span>` : '';
  const iconHtml = iconName ? `<span class="card-icon" aria-hidden="true">${icon(iconName)}</span>` : '';
  const inner = `
      <span class="card-head">${iconHtml}<span class="card-title">${escapeHtml(title)}</span>${tagHtml}</span>
      ${desc ? `<span class="card-desc">${escapeHtml(desc)}</span>` : ''}
      ${href ? `<span class="card-more">${external ? '跳转官方站点' : '查看详情'} ${icon('arrowRight')}</span>` : ''}${hint}`;

  return href
    ? `<article class="card"><a class="card-link${external ? ' is-external' : ''}" href="${escapeHtml(href)}" ${attrs} aria-label="${escapeHtml(title)}${external ? '，跳转官方站点' : ''}">${inner}</a></article>`
    : `<article class="card"><div class="card-static">${inner}</div></article>`;
}

/**
 * 渲染区块标题：眉题、主标题、描述、更多链接。
 * @param {{eyebrow?:string, title:string, desc?:string, moreHref?:string}} config
 * @returns {string} HTML 字符串
 */
export function renderSectionTitle({ eyebrow = '', title = '', desc = '', moreHref = '' } = {}) {
  const eyebrowHtml = eyebrow ? `<p class="section-eyebrow">${escapeHtml(eyebrow)}</p>` : '';
  const descHtml = desc ? `<p class="section-desc">${escapeHtml(desc)}</p>` : '';
  const moreHtml = moreHref
    ? `<a class="section-more" href="${escapeHtml(moreHref)}" aria-label="查看更多${escapeHtml(title)}内容">查看更多 ${icon('arrowRight')}</a>`
    : '';
  return `
  <div class="section-title">
    <div class="section-title-main">
      ${eyebrowHtml}
      <h2 class="section-heading">${escapeHtml(title)}</h2>
      ${descHtml}
    </div>
    ${moreHtml}
  </div>`;
}

/**
 * 渲染数据卡。value 或 note 含 TODO(待核) 时灰化显示，避免被误读为确定结论。
 * @param {{value:string, label:string, note?:string}} config
 * @returns {string} HTML 字符串
 */
export function renderStatCard({ value = '', label = '', note = '' } = {}) {
  const pending = /TODO\(待核\)/.test(String(value)) || /TODO\(待核\)/.test(String(note));
  // 含量化/唯一性表述的看板项，除口径文字外附可点击的官方来源角标
  const sourceBadge = /来源[：:]/.test(String(note))
    ? ` <a class="stat-source" href="${escapeHtml(SITE.officialSite)}" target="_blank" rel="noopener noreferrer">来源角标：官网（跳转官方站点）</a>`
    : '';
  const noteHtml = note ? `<p class="stat-note">${formatPending(note)}${sourceBadge}</p>` : '';
  return `
  <article class="stat${pending ? ' is-pending' : ''}">
    <p class="stat-value">${formatPending(value)}</p>
    <p class="stat-label">${escapeHtml(label)}</p>
    ${noteHtml}
  </article>`;
}

/**
 * 渲染空状态。
 * @param {string} text 空状态说明文案
 * @returns {string} HTML 字符串
 */
export function renderEmptyState(text = '暂无内容') {
  return `
  <div class="empty-state" role="status">
    <span class="empty-icon-wrap" aria-hidden="true">${icon('empty')}</span>
    <p class="empty-text">${escapeHtml(text)}</p>
  </div>`;
}
