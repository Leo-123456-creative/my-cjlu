/**
 * 学院与专业 · 页面级脚本。
 * 学院数据、ESI 数字取自 data.js；事实卡里有、但 data.js 未收录的学位点条目
 * 集中声明于 FACTS，逐字摘自 docs/CONTENT.md「已核实事实卡」。
 */
import { COLLEGES, STATS } from './data.js';
import { renderSectionTitle, renderStatCard, renderEmptyState, formatPending } from './components.js';
import { mount, getQueryParams, setQueryParams, onQueryChange } from './app.js';

/** data.js 未收录的事实摘录，逐字取自事实卡，不在 HTML 中硬编码 */
const FACTS = {
  // 「学科亮点」行
  clusterStatement: '"大仪器""大质量"两大特色学科专业集群',
  clusters: ['大仪器', '大质量'],
  // 「学位点」行
  doctoralCount: '2 个',
  doctoralNames: '光学工程、仪器科学与技术',
  masterCount: '15 个',
  masterNames: 'TODO(待核，具体名单未登记)'
};

/** 筛选项：cluster 由 data.js 的编辑分类决定，非官方口径 */
const CLUSTER_OPTIONS = ['全部', '大仪器', '大质量', '基础与人文', '其他'];

let currentCluster = '全部';
let currentQuery = '';

/** 简易转义，避免文本破坏 DOM 结构 */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/** 从 URL 读取 cluster / q，非法分类回落到「全部」 */
function readStateFromUrl() {
  const params = getQueryParams();
  const cluster = params.get('cluster') || '全部';
  currentCluster = CLUSTER_OPTIONS.includes(cluster) ? cluster : '全部';
  currentQuery = (params.get('q') || '').trim();
}

/** 把当前筛选写回 URL：主动操作可后退，初始化用 replaceState 同步 */
function syncUrl(mode = 'push') {
  setQueryParams({
    cluster: currentCluster === '全部' ? '' : currentCluster,
    q: currentQuery
  }, mode);
}

/** 1. 筛选栏：cluster 按钮 + 名称搜索，均为可访问控件 */
function renderFilterBar() {
  const buttons = CLUSTER_OPTIONS.map((option) => `
    <button type="button" class="filter-btn" data-cluster="${esc(option)}" aria-pressed="${option === currentCluster}">${esc(option)}</button>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '学院检索',
      title: '学院与专业',
      desc: `共 ${COLLEGES.length} 个教学单位，口径为学院（部、中心），不含独立学院。`
    })}
    <div class="filter-bar">
      <fieldset class="filter-group">
        <legend>按编辑分类筛选</legend>
        <div class="filter-buttons">${buttons}</div>
      </fieldset>
      <div class="search-field">
        <label for="college-search">按名称搜索</label>
        <input type="search" id="college-search" value="${esc(currentQuery)}" placeholder="输入学院名称关键词" autocomplete="off">
      </div>
    </div>
    <p class="filter-disclaimer">学院分类为编辑归类，非官方口径。</p>
    <p class="result-count" id="result-count" role="status" aria-live="polite"></p>`;
}

/** 2. 学院卡片列表：brief 为占位文案时灰化显示，不编造简介 */
function renderCollegeCards(list) {
  if (!list.length) {
    return renderEmptyState('未找到匹配的学院，请调整筛选条件或搜索关键词。');
  }

  return `<ul class="college-grid">${list.map((college) => {
    const isPlaceholder = college.brief === '简介待补充';
    return `
      <li class="college-card">
        <article>
          <h3 class="college-name">${esc(college.name)}</h3>
          <p class="college-cluster"><span>编辑分类</span>${esc(college.cluster)}</p>
          <p class="college-brief${isPlaceholder ? ' is-placeholder' : ''}">${esc(college.brief)}</p>
        </article>
      </li>`;
  }).join('')}</ul>`;
}

/** 依据当前筛选条件重新计数并渲染卡片 */
function updateResults() {
  const list = COLLEGES.filter((college) => {
    const clusterMatched = currentCluster === '全部' || college.cluster === currentCluster;
    const nameMatched = !currentQuery || college.name.includes(currentQuery);
    return clusterMatched && nameMatched;
  });

  mount('#result-count', `匹配 ${list.length} / ${COLLEGES.length} 个教学单位`);
  mount('#college-list', renderCollegeCards(list));
}

/** 绑定筛选按钮与搜索框；按钮 aria-pressed 同步，计数区 aria-live 播报 */
function bindFilterEvents() {
  document.querySelectorAll('.filter-btn').forEach((button) => {
    button.addEventListener('click', () => {
      currentCluster = button.dataset.cluster;
      document.querySelectorAll('.filter-btn').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      updateResults();
      syncUrl('push');
    });
  });

  const input = document.querySelector('#college-search');
  if (input) {
    input.addEventListener('input', () => {
      currentQuery = input.value.trim();
      updateResults();
      syncUrl('replace');
    });
    // 回车或失焦时记入历史，允许浏览器后退回到上一个关键词
    input.addEventListener('change', () => {
      currentQuery = input.value.trim();
      updateResults();
      syncUrl('push');
    });
  }
}

/** 3. 两大特色学科专业集群：数量按编辑归类统计，内涵待核 */
function renderClusters() {
  const blocks = FACTS.clusters.map((name) => {
    const count = COLLEGES.filter((college) => college.cluster === name).length;
    return `
      <article class="cluster-block">
        <h3>${esc(name)}</h3>
        <p>本站按编辑归类统计，归入该类的教学单位共 ${count} 个；集群具体内涵 ${formatPending('TODO(待核)')}，非官方口径。</p>
      </article>`;
  }).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '学科集群',
      title: '特色学科专业集群',
      desc: '集群名称逐字取自事实卡；本站未收录集群内涵说明，不作推测。'
    })}
    <blockquote class="cluster-notice">
      <p>${esc(FACTS.clusterStatement)}。</p>
      <footer>来源：docs/CONTENT.md「学科亮点」事实卡。</footer>
    </blockquote>
    <div class="cluster-grid">${blocks}</div>`;
}

/** 4. 学位点与 ESI：标注统计口径与「以官网最新公告为准」，ESI 数量不填推测值 */
function renderDegrees() {
  const esi = STATS.find((item) => item.key === 'esi');

  return `
    ${renderSectionTitle({
      eyebrow: '学科与学位',
      title: '学位点与 ESI 说明',
      desc: '数值与统计口径取自已核实事实卡；以官网最新公告为准。'
    })}
    <table class="degree-table">
      <caption>学位点统计口径（数据以官网最新公告为准）</caption>
      <thead>
        <tr>
          <th scope="col">层次</th>
          <th scope="col">数量</th>
          <th scope="col">已核实名称 / 说明</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">博士一级学科</th>
          <td>${esc(FACTS.doctoralCount)}</td>
          <td>${esc(FACTS.doctoralNames)}</td>
        </tr>
        <tr>
          <th scope="row">硕士一级学科</th>
          <td>${esc(FACTS.masterCount)}</td>
          <td>${formatPending(FACTS.masterNames)}</td>
        </tr>
      </tbody>
    </table>
    <div class="esi-note">
      <h3>ESI 前 1%</h3>
      ${renderStatCard(esi)}
      <p class="esi-caveat">口径冲突，具体数量 ${formatPending('TODO(待核)')}，以官网最新公告为准；本站不填 5 或 8 等推测值。</p>
    </div>`;
}

/** 页面初始化：只渲染 main 内的四个 section */
export function initColleges() {
  readStateFromUrl();
  mount('#filter', renderFilterBar());
  updateResults();
  mount('#clusters', renderClusters());
  mount('#degrees', renderDegrees());
  syncUrl('replace');
  bindFilterEvents();

  // 浏览器前进 / 后退：重读 URL 并恢复筛选控件状态，不再写历史
  onQueryChange(() => {
    readStateFromUrl();
    mount('#filter', renderFilterBar());
    updateResults();
  });
}
