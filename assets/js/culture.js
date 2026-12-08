/**
 * 计量文化 · 页面级脚本。
 * CULTURE_ITEMS、SITE 取自 data.js；事实卡里有、但 data.js 未收录的条目
 * 集中声明于 FACTS，逐字摘自 docs/CONTENT.md「已核实事实卡」。
 */
import { CULTURE_ITEMS } from './data.js';
import { renderSectionTitle, formatPending } from './components.js';
import { mount } from './app.js';

/** data.js 未收录的事实摘录，逐字取自事实卡，不在 HTML 中硬编码 */
const FACTS = {
  // 「办学特色」行
  uniqueClaim: '我国及世界唯一一所以"计量"命名的高校',
  featureSource: 'https://www.cjlu.edu.cn/zgjlj/xwz2025/xxzl1.htm',
  // 「文化地标」行中的逸夫计量博物馆条目
  museumName: '逸夫计量博物馆',
  museumIntro: '全国高校首家计量博物馆，2017 开馆，约 1700㎡，700 余件藏品',
  museumYear: '2017',
  museumArea: '约 1700㎡',
  museumCollection: '700 余件藏品',
  // 「计量文化符号」行末的态度表述
  museumMotto: '"度万物、量天地、衡公平"',
  // 「博物馆理念」行
  museumIdea: '"公平公正、诚实守信"',
  // 「计量文化符号」行中以计量人物命名的路段
  roads: ['张衡道', '沈括路', '方升路']
};

/** 简易转义，避免文本破坏 DOM 结构 */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/**
 * 计量器物图鉴的自绘 SVG 占位。
 * 只用 currentColor、无外部资源、无文字，viewBox 自适应；禁止使用官网图片。
 */
const ARTIFACT_SVG = {
  'motto-stele': '<svg class="artifact-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 54h36M20 54V18a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v36"/><path d="M26 24h12M26 32h12M26 40h12"/></svg>',
  'lake-name-stele': '<svg class="artifact-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 46h24M24 46V22a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v24"/><path d="M28 29h8"/><path d="M8 54c4-3 8-3 12 0s8 3 12 0 8-3 12 0 8 3 12 0"/></svg>',
  'iron-quan': '<svg class="artifact-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M27 10h10v6H27z"/><path d="M20 16h24l5 34H15z"/><path d="M23 28h18M21 39h22"/></svg>',
  'stone-quan': '<svg class="artifact-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="32" cy="32" r="21"/><circle cx="32" cy="32" r="12"/><path d="M32 11v7M32 46v7M11 32h7M46 32h7"/></svg>',
  'sundial': '<svg class="artifact-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="14"/><circle cx="32" cy="32" r="3"/><path d="M32 10v6M32 48v6M10 32h6M48 32h6"/><path d="M32 32l12-12"/></svg>',
  'zhangheng-road': '<svg class="artifact-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 54L25 10h14l11 44"/><path d="M19 43h26M21 33h22"/><circle cx="32" cy="22" r="4"/><path d="M32 16v-4M26 22h-4M38 22h4"/></svg>',
  'shenkuo-road': '<svg class="artifact-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 54L25 10h14l11 44"/><path d="M19 43h26M21 33h22"/><path d="M32 19l6 12-6 4-6-4z"/><path d="M32 35v8"/></svg>',
  'fangsheng-road': '<svg class="artifact-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 22h30v28H17z"/><path d="M17 31h30M17 40h30"/><path d="M25 22v9M39 22v9"/><path d="M13 54h38"/></svg>'
};

/** 无匹配时用通用度量符号占位，避免空图 */
function artifactSvg(id) {
  return ARTIFACT_SVG[id]
    || '<svg class="artifact-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 32h44"/><path d="M18 26v12M26 26v12M34 26v12M42 26v12"/></svg>';
}

/** 1. 开篇主张：逐字取自事实卡，带官方来源外链（属性写全，不依赖后置扫描） */
function renderIntro() {
  return `
    ${renderSectionTitle({
      eyebrow: '计量文化',
      title: '以计量命名的高校',
      desc: '开篇主张逐字取自已核实事实卡，并附官方来源链接。'
    })}
    <blockquote class="culture-claim">
      <p>${esc(FACTS.uniqueClaim)}</p>
      <footer>
        <a href="${esc(FACTS.featureSource)}" target="_blank" rel="noopener noreferrer">查看官方来源<span class="external-hint">（跳转官方站点）</span></a>
      </footer>
    </blockquote>
    <p class="culture-source">来源：docs/CONTENT.md「办学特色」事实卡，核实日期 2026-12-08。</p>`;
}

/** 2. 逸夫计量博物馆：介绍与理念取自事实卡，配本站作者自摄照片 */
function renderMuseum() {
  return `
    ${renderSectionTitle({
      eyebrow: '文化地标',
      title: FACTS.museumName,
      desc: '介绍与理念逐字取自事实卡；照片由本站作者自摄。'
    })}
    <div class="museum-grid">
      <div class="museum-body">
        <p class="museum-intro">${esc(FACTS.museumIntro)}</p>
        <p class="museum-source">来源：<a href="https://www.cjlu.edu.cn" target="_blank" rel="noopener noreferrer">官网校园景观（跳转官方站点）</a></p>
        <blockquote class="museum-motto">
          <p>${esc(FACTS.museumMotto)}</p>
          <footer>博物馆理念：${esc(FACTS.museumIdea)}</footer>
        </blockquote>
        <dl class="museum-facts">
          <div class="museum-fact-row">
            <dt>开馆年份</dt>
            <dd><time datetime="${esc(FACTS.museumYear)}">${esc(FACTS.museumYear)}</time></dd>
          </div>
          <div class="museum-fact-row">
            <dt>面积口径</dt>
            <dd>${esc(FACTS.museumArea)}</dd>
          </div>
          <div class="museum-fact-row">
            <dt>藏品口径</dt>
            <dd>${esc(FACTS.museumCollection)}</dd>
          </div>
        </dl>
      </div>
      <figure class="museum-figure">
        <img src="../assets/img/metrology-museum.jpg" alt="逸夫计量博物馆展厅，本站作者自摄" loading="lazy" decoding="async">
        <figcaption>逸夫计量博物馆展厅（本站作者自摄）</figcaption>
      </figure>
    </div>`;
}

/** 3. 计量器物图鉴：CULTURE_ITEMS 八项，内联自绘 SVG，不使用官网图片 */
function renderArtifacts() {
  const cards = CULTURE_ITEMS.map((item) => `
    <li class="artifact-card">
      <figure class="artifact-figure">
        <span class="artifact-icon" aria-hidden="true">${artifactSvg(item.id)}</span>
        <figcaption>
          <strong class="artifact-name">${esc(item.name)}</strong>
          <span class="artifact-note">${esc(item.note)}</span>
        </figcaption>
      </figure>
    </li>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '器物图鉴',
      title: '计量器物图鉴',
      desc: `共 ${CULTURE_ITEMS.length} 项，名称取自事实卡；图形为本站自绘 SVG 占位，解读待补充。`
    })}
    <ul class="artifact-grid">${cards}</ul>`;
}

/** 4. 计量命名路楼：名称取自事实卡，释义一律待核 */
function renderNamedRoads() {
  const rows = FACTS.roads.map((name) => `
    <tr>
      <th scope="row">${esc(name)}</th>
      <td>文化解读待补充</td>
    </tr>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '校园计量',
      title: '校园里的计量命名路楼',
      desc: '名称逐字取自「计量文化符号」事实卡；具体释义未核实，不作推测。'
    })}
    <table class="road-table">
      <caption>以计量人物命名的路楼（名称取自事实卡，释义待核）</caption>
      <thead>
        <tr><th scope="col">名称</th><th scope="col">说明</th></tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;
}

/** 5. 结尾引导：同目录跳转到校园导览 */
function renderNext() {
  return `
    ${renderSectionTitle({
      eyebrow: '继续浏览',
      title: '走进校园',
      desc: '结合文化地标与校园导览，继续了解校园空间。'
    })}
    <p class="next-paragraph">校园地标与推荐游览路线请见 <a href="campus.html">校园导览</a>，可查看自绘示意图、地标热点与示意路线。</p>`;
}

/** 页面初始化：只渲染 main 内的五个 section */
export function initCulture() {
  mount('#intro', renderIntro());
  mount('#museum', renderMuseum());
  mount('#artifacts', renderArtifacts());
  mount('#named-roads', renderNamedRoads());
  mount('#next', renderNext());
}
