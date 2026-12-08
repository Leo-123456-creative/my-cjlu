/**
 * 认识量大 · 页面级脚本。
 * 数据统一来自 data.js；事实卡里有、但 data.js 未收录的条目集中声明于 FACTS，
 * 逐字摘自 docs/CONTENT.md「已核实事实卡」，禁止新增、推测或润色数字。
 */
import { SITE, SPIRIT, STATS, TIMELINE } from './data.js';
import { renderStatCard, renderSectionTitle, formatPending } from './components.js';
import { mount } from './app.js';

/**
 * data.js 未收录的事实摘录，逐字取自事实卡「办学特色」行。
 * 不在 HTML 中硬编码，页面渲染时由此注入。
 */
const FACTS = {
  feature: '以计量、标准、质量、市场监管和检验检疫为办学特色；我国及世界唯一一所以"计量"命名的高校'
};

/** 简易转义，避免文本破坏 DOM 结构 */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/** 1. 学校总览：办学特色、共建表述、校区地址与自摄照片 */
function renderOverview() {
  // 共建与省重点建设表述取自「历史沿革」2019 节点，与 TIMELINE 同源，不另抄一份
  const cooperation = TIMELINE.find((item) => item.year === 2019);

  return `
    ${renderSectionTitle({
      eyebrow: '学校概况',
      title: '学校总览',
      desc: '以下表述逐字取自已核实事实卡，来源与核实日期见折叠说明。'
    })}
    <div class="overview-grid">
      <div class="overview-body">
        <h3 class="overview-subheading">办学特色</h3>
        <blockquote class="feature-quote">
          <p>${esc(FACTS.feature)}</p>
          <p class="feature-source">来源：<a href="https://www.cjlu.edu.cn/zgjlj/xwz2025/xxzl1.htm" target="_blank" rel="noopener noreferrer">官网学校简介（跳转官方站点）</a></p>
        </blockquote>

        <h3 class="overview-subheading">共建与重点建设</h3>
        <p class="overview-paragraph">${cooperation ? esc(cooperation.title) : formatPending('TODO(待核)')}</p>
        <p class="overview-source">来源：历史沿革事实卡（${cooperation ? cooperation.year : formatPending('TODO(待核)')} 节点）。</p>

        <h3 class="overview-subheading">校区地址</h3>
        <dl class="address-list">
          <div class="address-row">
            <dt>西区</dt>
            <dd><address>${esc(SITE.addressWest)}</address></dd>
          </div>
          <div class="address-row">
            <dt>东区</dt>
            <dd><address>${esc(SITE.addressEast)}</address></dd>
          </div>
          <div class="address-row">
            <dt>邮编</dt>
            <dd><data value="${esc(SITE.postcode)}">${esc(SITE.postcode)}</data></dd>
          </div>
          <div class="address-row">
            <dt>电话</dt>
            <dd><a href="tel:${esc(SITE.phone)}">${esc(SITE.phone)}</a></dd>
          </div>
        </dl>

        <details class="source-details">
          <summary>数据来源与口径</summary>
          <p>办学特色、历史沿革、校区地址与官方入口取自 docs/CONTENT.md 已核实事实卡，核实日期 2026-12-08；学校简称 ${esc(SITE.shortName)}（<abbr title="${esc(SITE.enName)}">${esc(SITE.abbr)}</abbr>）同样取自事实卡。本站为非官方展示站点，信息以学校官网与招生网为准。</p>
        </details>
      </div>

      <figure class="overview-figure">
        <img src="../assets/img/library.jpg" alt="逸夫图书馆，本站作者自摄" loading="lazy" decoding="async">
        <figcaption>逸夫图书馆（本站作者自摄）</figcaption>
      </figure>
    </div>`;
}

/** 2. 发展时间轴：TIMELINE 的 title 与 desc 内容相同，只取一份；年份用 time 标签 */
function renderTimeline() {
  const firstYear = TIMELINE[0]?.year;
  const lastYear = TIMELINE[TIMELINE.length - 1]?.year;
  const items = TIMELINE.map((item) => `
    <li class="timeline-item">
      <time class="timeline-year" datetime="${item.year}">${item.year}</time>
      <p class="timeline-event">${esc(item.title)}</p>
    </li>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '发展历程',
      title: '发展时间轴',
      desc: `从 ${firstYear} 到 ${lastYear}，共 ${TIMELINE.length} 个节点，逐字取自「历史沿革」事实卡。`
    })}
    <ol class="timeline" tabindex="0" aria-label="发展时间轴，窄屏可横向滚动">${items}</ol>`;
}

/** 3. 一训三风四卡 + 办学理念三卡，全部取自 SPIRIT */
function renderSpirit() {
  const spiritCards = [
    { label: '校训', value: SPIRIT.motto },
    { label: '校风', value: SPIRIT.schoolSpirit },
    { label: '教风', value: SPIRIT.teachingSpirit },
    { label: '学风', value: SPIRIT.studySpirit }
  ];
  const philosophyCards = SPIRIT.philosophy.split('、');

  const spiritHtml = spiritCards.map((card) => `
    <li class="spirit-card">
      <p class="spirit-label">${esc(card.label)}</p>
      <p class="spirit-value">${esc(card.value)}</p>
    </li>`).join('');

  const philosophyHtml = philosophyCards.map((value, index) => `
    <li class="philosophy-card">
      <span class="philosophy-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <p class="philosophy-value">${esc(value)}</p>
    </li>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '精神文化',
      title: '一训三风与办学理念',
      desc: '逐字取自「校训」「一训三风」「办学理念」三行事实卡。'
    })}
    <h3 class="spirit-subheading">一训三风</h3>
    <ul class="spirit-grid">${spiritHtml}</ul>
    <h3 class="spirit-subheading">办学理念</h3>
    <ol class="philosophy-grid">${philosophyHtml}</ol>`;
}

/** 4. 数字看量大：复用公共组件 renderStatCard，ESI 项由组件自动灰化 */
function renderStats() {
  const cards = STATS.map((item) => renderStatCard(item)).join('');
  return `
    ${renderSectionTitle({
      eyebrow: '数字看板',
      title: '数字看量大',
      desc: '数值与统计口径取自已核实事实卡；待核项灰化显示，不填推测数字。'
    })}
    <div class="stats-grid">${cards}</div>`;
}

/** 5. 校长致辞占位：事实卡无原文，标注 TODO(待核，需授权)，不虚构 */
function renderPresidentMessage() {
  return `
    ${renderSectionTitle({
      eyebrow: '致辞',
      title: '校长致辞',
      desc: '事实卡未收录致辞原文，本区仅作占位。'
    })}
    <blockquote class="message-placeholder">
      <p>${formatPending('TODO(待核，需授权)：校长致辞原文尚未获取，本站不虚构内容。')}</p>
      <footer>占位说明：取得授权文本后方可填充。</footer>
    </blockquote>`;
}

/** 页面初始化：只渲染 main 内的五个 section */
export function initAbout() {
  mount('#overview', renderOverview());
  mount('#timeline', renderTimeline());
  mount('#spirit', renderSpirit());
  mount('#stats', renderStats());
  mount('#president-message', renderPresidentMessage());
}
