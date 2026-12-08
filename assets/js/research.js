/**
 * 科研与平台 · 页面级脚本。
 * 三条重点信息逐字取自 docs/CONTENT.md「已核实事实卡」的「科研平台」行，
 * 集群名称取自「学科亮点」行；事实卡没有的成果、奖项、经费与论文数一律不写。
 */
import { SITE } from './data.js';
import { renderCard, renderSectionTitle, formatPending } from './components.js';
import { mount } from './app.js';

/** data.js 未收录的事实摘录，逐字取自事实卡，保留 ASCII 直引号 */
const FACTS = {
  // 「科研平台」行：以分号拆为三条，逐字展示，不改写数字
  researchCell: '省部级以上科研平台 40 余个；参与"超高灵敏极弱磁场和惯性测量装置"国家重大科技基础设施培育建设；获全球首届唯一"ISO 标准化高等教育奖"',
  // 「学科亮点」行
  clusterStatement: '"大仪器""大质量"两大特色学科专业集群',
  clusters: ['大仪器', '大质量']
};

/** 外链统一属性：initPage 在页面内容渲染前扫描，故页面级外链必须自行写全 */
const externalAttrs = 'target="_blank" rel="noopener noreferrer"';
const externalHint = '（跳转官方站点）';

/** 简易转义，避免文本破坏 DOM 结构 */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/** 1. 三张重点卡：逐字取自事实卡，每张带官方来源链接 */
function renderHighlights() {
  const items = FACTS.researchCell.split('；');
  const cards = items.map((text, index) => `
    <article class="research-card">
      <p class="research-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</p>
      <h3 class="research-text">${esc(text)}</h3>
      <p class="research-source">
        来源：事实卡「科研平台」行（官网学校总览）·
        <a href="${esc(SITE.officialSite)}" ${externalAttrs}>官网学校总览${externalHint}</a>
      </p>
    </article>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '科研概览',
      title: '科研与平台',
      desc: '以下三条逐字取自已核实事实卡「科研平台」行，数量与专有名称不作改写。'
    })}
    <div class="research-grid">${cards}</div>
    <details class="source-details">
      <summary>来源与口径说明</summary>
      <table class="source-table">
        <caption>已核实科研条目与来源（核实日期 2026-12-08）</caption>
        <thead>
          <tr><th scope="col">序号</th><th scope="col">条目</th><th scope="col">来源</th></tr>
        </thead>
        <tbody>
          ${items.map((text, index) => `
            <tr>
              <th scope="row">${String(index + 1).padStart(2, '0')}</th>
              <td>${esc(text)}</td>
              <td>官网学校总览（事实卡「科研平台」行）</td>
            </tr>`).join('')}
        </tbody>
      </table>
      <p class="source-caveat">本站不转载官方正文；条目以官网公布为准。点击上方来源链接即跳转官方站点。</p>
    </details>`;
}

/** 2. 代表性成果：事实卡无稿源，标注 TODO(待核，需官方稿源)，不编造成果 */
function renderAchievements() {
  return `
    ${renderSectionTitle({
      eyebrow: '成果展示',
      title: '代表性成果',
      desc: '本站未收录经核实的成果清单，本区仅作占位。'
    })}
    <blockquote class="achievement-placeholder">
      <p>${formatPending('TODO(待核，需官方稿源)：代表性成果清单尚未取得授权稿源，本站不编造奖项、经费或论文数量。')}</p>
      <footer>取得官方稿源并完成核实后，方可填充本区内容。</footer>
    </blockquote>`;
}

/** 3. 学科集群交叉链接：名称取自事实卡，内涵标 TODO(待核) */
function renderClusterLinks() {
  const cards = FACTS.clusters.map((name) => `
    <div class="cluster-link-item">
      ${renderCard({
        title: name,
        desc: '查看归入该编辑分类的教学单位；集群具体内涵为待核项。',
        href: 'colleges.html'
      })}
    </div>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '学科集群',
      title: '大仪器与大质量',
      desc: '集群名称逐字取自事实卡「学科亮点」行；本站分类为编辑归类，非官方口径。'
    })}
    <blockquote class="cluster-notice">
      <p>${esc(FACTS.clusterStatement)}。</p>
      <footer>来源：docs/CONTENT.md「学科亮点」事实卡；集群具体内涵 ${formatPending('TODO(待核)')}。</footer>
    </blockquote>
    <div class="cluster-link-grid">${cards}</div>`;
}

/** 页面初始化：只渲染 main 内的三个 section */
export function initResearch() {
  mount('#highlights', renderHighlights());
  mount('#achievements', renderAchievements());
  mount('#cluster-links', renderClusterLinks());
}
