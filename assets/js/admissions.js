/**
 * 招生与报考 · 页面级脚本。
 * 本站不是招生平台：页面只提供站内导航与流程性提示，不发布政策、计划、分数或选考结论。
 * 官方入口取自 data.js 的 SITE.admissionsSite；事实性表述逐字取自事实卡「官方入口」行。
 */
import { SITE } from './data.js';
import { renderCard, renderSectionTitle, formatPending } from './components.js';
import { mount } from './app.js';

/** data.js 未收录的事实摘录，逐字取自事实卡「官方入口」行 */
const FACTS = {
  phoneSource: '事实卡「官方入口」行，来源：阳光高考'
};

/** 外链统一属性：initPage 在页面内容渲染前扫描，故页面级外链必须自行写全 */
const externalAttrs = 'target="_blank" rel="noopener noreferrer"';
const externalHint = '（跳转官方站点）';

/** 流程性问答：只描述查询路径，不涉及分数、政策结论或选考要求 */
const FAQS = [
  {
    question: '如何获取权威招生信息？',
    answer: `请以招生网 ${SITE.admissionsSite} 公布的信息为准。本站为非官方展示站点，不发布招生政策、计划与分数，也不对官方条款作解释。`
  },
  {
    question: '想了解专业与教学单位设置，应该从哪里开始？',
    answer: '可先在本站「学院与专业」栏目浏览教学单位名单与检索入口；具体招生专业、专业名称及当年变化情况，请以招生网公布为准。'
  },
  {
    question: '招生章程在哪里查阅？',
    answer: '请进入招生网查找当年招生章程。本站不转载章程正文，也不对条款作结论性解读；所有政策表述以招生网为准。'
  },
  {
    question: '往年录取分数如何查询？',
    answer: '本站「历年录取分数」区块为待核项，不展示任何分数，也不做区间推测。请前往招生网查询官方公开数据。'
  },
  {
    question: '选考科目要求怎么确认？',
    answer: '本站「专业选考要求」区块为待核项。选考科目要求以招生网及相应省级考试机构当年公布的信息为准。'
  },
  {
    question: '招生咨询电话从哪里获取？',
    answer: '已核实的官方电话如下，其余联系方式以招生网公布为准。'
  }
];

/** 三块待核信息：明确 TODO(待核)，并给出招生网跳转 */
const PENDING_ITEMS = [
  { label: '历年录取分数', text: 'TODO(待核)：本站不展示任何分数，请以招生网公布为准。' },
  { label: '招生计划', text: 'TODO(待核)：本站不展示年度计划数，请以招生网公布为准。' },
  { label: '专业选考要求', text: 'TODO(待核)：本站不展示选考科目要求，请以招生网公布为准。' }
];

/** 简易转义，避免文本破坏 DOM 结构 */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/** 1. 非官方提示条：逐字展示指定文案 */
function renderNotice() {
  return `
    <blockquote class="admission-notice">
      <p>本站非官方招生平台，所有招生政策、计划与分数以 ${esc(SITE.admissionsSite)} 为准</p>
      <footer>本站不发布招生政策、计划与分数，仅提供站内导航与查询路径提示。</footer>
    </blockquote>`;
}

/** 2. 官方招生网大 CTA：外链属性与提示齐全 */
function renderOfficialCta() {
  return `
    ${renderSectionTitle({
      eyebrow: '官方入口',
      title: '招生网',
      desc: '招生政策、计划、分数与章程均以下方官方站点公布为准。'
    })}
    <div class="cta-wrap">
      ${renderCard({
        title: '学校招生网',
        desc: `打开 ${SITE.admissionsSite} 查阅官方招生信息。`,
        href: SITE.admissionsSite,
        tag: '官方站点',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'
      })}
    </div>
    <p class="cta-caveat">点击即离开本站，跳转官方站点；本站对官方页面内容不作任何承诺或解释。</p>`;
}

/** 3. 报考 FAQ：六条 details/summary，只写流程路径 */
function renderFaq() {
  const items = FAQS.map((item, index) => `
    <details class="faq-item">
      <summary>
        <span class="faq-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <span>${esc(item.question)}</span>
      </summary>
      <div class="faq-answer"><p>${formatPending(item.answer)}</p>${
        index === FAQS.length - 1
          ? `<address class="faq-phone"><a href="tel:${esc(SITE.phone)}">${esc(SITE.phone)}</a><span class="faq-source">来源：${esc(FACTS.phoneSource)}</span></address>`
          : ''
      }</div>
    </details>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '报考指引',
      title: '报考常见问题',
      desc: '以下仅为查询路径说明，不涉及具体分数、政策结论或选考要求。'
    })}
    <div class="faq-list">${items}</div>`;
}

/** 4. 待核信息：三块明确标 TODO(待核)，并附招生网跳转 */
function renderPending() {
  const rows = PENDING_ITEMS.map((item) => `
    <div class="pending-row">
      <dt>${esc(item.label)}</dt>
      <dd>
        <p class="pending-text">${formatPending(item.text)}</p>
        <a class="pending-link" href="${esc(SITE.admissionsSite)}" ${externalAttrs}>前往招生网核对${externalHint}</a>
      </dd>
    </div>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '待核信息',
      title: '分数、计划与选考要求',
      desc: '以下三块均未在已核实事实卡中登记，本站不填推测值。'
    })}
    <dl class="pending-list">${rows}</dl>`;
}

/** 5. 专业查询入口：站内跳转到学院与专业 */
function renderMajorEntry() {
  return `
    ${renderSectionTitle({
      eyebrow: '站内入口',
      title: '专业查询',
      desc: '浏览本站已收录的教学单位名单；具体招生专业以招生网为准。'
    })}
    <div class="entry-grid">
      ${renderCard({
        title: '学院与专业',
        desc: '查看教学单位卡片、编辑分类检索与学位点口径说明。',
        href: 'colleges.html'
      })}
      <aside class="entry-aside">
        <h3>口径说明</h3>
        <p>学院分类为编辑归类，非官方口径；招生专业名称与当年计划请以 <abbr title="学校招生网">招生网</abbr> 公布为准。</p>
      </aside>
    </div>`;
}

/** 页面初始化：只渲染 main 内的五个 section */
export function initAdmissions() {
  mount('#notice', renderNotice());
  mount('#official-cta', renderOfficialCta());
  mount('#faq', renderFaq());
  mount('#pending', renderPending());
  mount('#major-entry', renderMajorEntry());
}
