/**
 * 全站搜索 · 本地索引与检索逻辑。
 * 只读取 data.js 导出数据与本文件声明的页面元信息，禁止 fetch 本地 JSON。
 * 安全约束：所有进入 innerHTML 的片段都先做 HTML 转义，再包裹 <mark> 高亮。
 */
import { SITE, COLLEGES, LANDMARKS, CULTURE_ITEMS, NEWS, TIMELINE } from './data.js';

/** 依据当前页面位置推断相对路径前缀，保证搜索结果在根目录与 pages/ 下都可跳转 */
function pageBase() {
  const path = typeof window === 'undefined' ? '' : (window.location.pathname || '');
  return /\/pages\//.test(path) ? '../' : '';
}

/** 15 个页面的元信息：标题取站点地图页面名，摘要取各页现有 meta description 的原文片段 */
const PAGE_META = [
  {
    key: 'index', title: '首页', summary: '面向考生、新生、在校生、校友与访客的非官方校情展示与校园导览站点。',
    tags: ['首页', '站点入口', '非官方']
  },
  {
    key: 'about', title: '认识量大', summary: '认识量大栏目汇集学校总览、发展时间轴、一训三风、办学理念与数字看板，展示已核实的校情信息。',
    tags: ['校情', '时间轴', '办学理念']
  },
  {
    key: 'culture', title: '计量文化', summary: '介绍计量文化符号、逸夫计量博物馆与校园计量命名路楼，配本站自绘图形与自摄照片。',
    tags: ['计量文化', '博物馆', '器物']
  },
  {
    key: 'colleges', title: '学院与专业', summary: '提供教学单位卡片、编辑分类筛选与名称检索，展示学科专业集群与学位点统计口径。',
    tags: ['学院', '专业', '学科集群']
  },
  {
    key: 'admissions', title: '招生与报考', summary: '提供官方招生网入口、流程性报考问答与待核信息提示，不发布政策、计划与分数。',
    tags: ['招生', '报考', '官方入口']
  },
  {
    key: 'research', title: '科研与平台', summary: '展示已核实的科研平台、重大科技基础设施培育建设与标准化教育奖信息，并提供代表性成果占位。',
    tags: ['科研', '平台', '成果占位']
  },
  {
    key: 'campus', title: '校园导览', summary: '提供自绘校园示意图、可聚焦地标热点、本站作者自摄照片与半日游及一日游示意路线。',
    tags: ['校园', '导览', '地标', '示意图']
  },
  {
    key: 'life', title: '校园生活', summary: '以学生视角记录图书馆、书院、宿舍、食堂、社团、体育馆与日月湖的日常片段。',
    tags: ['校园生活', '学生视角', '设施待核']
  },
  {
    key: 'news', title: '新闻动态', summary: '展示本站自制的演示公告，提供分类筛选、关键词过滤与分页浏览，并非学校官方新闻。',
    tags: ['演示数据', '新闻动态', '分页']
  },
  {
    key: 'news-detail', title: '新闻详情', summary: '按 URL 参数 id 展示 data.js 中的站点演示公告；条目不存在时显示友好空态。',
    tags: ['演示数据', '模板页', 'URL 参数']
  },
  {
    key: 'calendar', title: '校历与日历', summary: '提供学期节点示意时间轴与日程卡片，不发布具体日期，示意内容请以学校通知为准。',
    tags: ['校历', '示意', '非官方']
  },
  {
    key: 'services', title: '服务大厅', summary: '按官方站点、学习资源、生活服务与办事指引四组整理入口；未核实的官方子域与办事条目标注待核。',
    tags: ['服务', '官方入口', '办事指引']
  },
  {
    key: 'search', title: '全站搜索', summary: '基于本地数据提供全站检索，支持标题、摘要与标签匹配及关键词高亮。',
    tags: ['搜索', '检索', '高亮']
  },
  {
    key: 'contact', title: '关于本站', summary: '说明建站目的、完整非官方免责声明、数据与素材来源致谢、反馈入口及素材授权规则。',
    tags: ['关于本站', '免责声明', '素材来源']
  },
  {
    key: '404', title: '页面未找到', summary: '访问的地址超出本站量程，可返回首页或使用全站搜索继续浏览。',
    tags: ['404', '错误页', '返回首页']
  }
];

/** 页面文件名映射：仅使用站点地图已登记的 URL */
const PAGE_FILES = {
  index: 'index.html',
  about: 'pages/about.html',
  culture: 'pages/culture.html',
  colleges: 'pages/colleges.html',
  admissions: 'pages/admissions.html',
  research: 'pages/research.html',
  campus: 'pages/campus.html',
  life: 'pages/life.html',
  news: 'pages/news.html',
  'news-detail': 'pages/news-detail.html',
  calendar: 'pages/calendar.html',
  services: 'pages/services.html',
  search: 'pages/search.html',
  contact: 'pages/contact.html',
  '404': '404.html'
};

let cachedIndex = null;

/** HTML 转义：高亮前后都只处理转义后的字符串片段 */
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/** 正则元字符转义，避免用户输入被当成正则执行 */
function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** 分词：连续中文按整段匹配，空格（含全角）分隔为多关键词 AND */
function tokenize(query) {
  return String(query ?? '')
    .trim()
    .toLowerCase()
    .split(/[\s\u3000]+/)
    .filter(Boolean);
}

/**
 * 先转义再高亮：用捕获组切分原文，对每个片段单独转义；
 * 只有奇数下标的命中片段会被 <mark> 包裹，因此不会把用户输入直接拼进 innerHTML。
 */
function highlightText(text, tokens) {
  const source = String(text ?? '');
  if (!tokens.length) return escapeHtml(source);
  const ordered = tokens.slice().sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(${ordered.map(escapeRegExp).join('|')})`, 'gi');
  return source
    .split(pattern)
    .map((part, index) => (index % 2 === 1 ? `<mark>${escapeHtml(part)}</mark>` : escapeHtml(part)))
    .join('');
}

/**
 * 构建索引：15 个页面 + data.js 的五组数据条目。
 * @returns {Array<{title:string, url:string, type:string, tags:string[], summary:string}>}
 */
export function buildSearchIndex() {
  if (cachedIndex) return cachedIndex.slice();
  const base = pageBase();
  const entries = PAGE_META.map((meta) => ({
    title: meta.title,
    url: `${base}${PAGE_FILES[meta.key]}`,
    type: '页面',
    tags: meta.tags.slice(),
    summary: meta.summary
  }));

  COLLEGES.forEach((item) => {
    entries.push({
      title: item.name,
      url: `${base}pages/colleges.html?q=${encodeURIComponent(item.name)}`,
      type: '学院',
      tags: [item.cluster, '学院', '编辑分类'],
      summary: `编辑分类：${item.cluster}；${item.brief}`
    });
  });

  LANDMARKS.forEach((item) => {
    entries.push({
      title: item.name,
      url: `${base}pages/campus.html?id=${encodeURIComponent(item.id)}`,
      type: '地标',
      tags: ['地标', '文化地标'],
      summary: `分区：${item.zone}；${item.desc}`
    });
  });

  CULTURE_ITEMS.forEach((item) => {
    entries.push({
      title: item.name,
      url: `${base}pages/culture.html#artifacts`,
      type: '文化条目',
      tags: ['计量文化', '器物'],
      summary: item.note
    });
  });

  NEWS.forEach((item) => {
    entries.push({
      title: item.title,
      url: `${base}pages/news-detail.html?id=${encodeURIComponent(item.id)}`,
      type: '演示公告',
      tags: [item.category, '演示数据'],
      summary: item.summary
    });
  });

  TIMELINE.forEach((item) => {
    entries.push({
      title: item.title,
      url: `${base}pages/about.html#timeline`,
      type: '时间轴节点',
      tags: [String(item.year), '历史沿革'],
      summary: item.desc
    });
  });

  cachedIndex = entries;
  return entries.slice();
}

/**
 * 检索：中文连续匹配、大小写不敏感、多关键词 AND。
 * 排序权重：标题命中 3 > 标签命中 2 > 摘要命中 1；同分按索引顺序。
 * @param {string} query 检索词
 * @returns {Array<{title:string, url:string, type:string, snippet:string, highlight:string}>}
 *          snippet 与 highlight 均为「先转义再高亮」后的安全 HTML 片段。
 */
export function search(query) {
  const tokens = tokenize(query);
  if (!tokens.length) return [];

  const scored = [];
  buildSearchIndex().forEach((entry, order) => {
    const title = entry.title.toLowerCase();
    const tags = entry.tags.join(' ').toLowerCase();
    const summary = entry.summary.toLowerCase();
    let score = 0;

    for (const token of tokens) {
      if (title.includes(token)) score += 3;
      else if (tags.includes(token)) score += 2;
      else if (summary.includes(token)) score += 1;
      else return; // AND：任一关键词未命中则整条排除
    }
    scored.push({ entry, score, order });
  });

  scored.sort((a, b) => b.score - a.score || a.order - b.order);
  return scored.map(({ entry }) => ({
    title: entry.title,
    url: entry.url,
    type: entry.type,
    snippet: highlightText(entry.summary, tokens),
    highlight: highlightText(entry.title, tokens)
  }));
}
