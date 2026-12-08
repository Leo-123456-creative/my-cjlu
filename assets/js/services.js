/**
 * 服务大厅 · 页面级脚本。
 * 外链只使用 data.js 中 SITE 的白名单官方地址；其他官方子域未登记，一律 TODO(待核)。
 * 办事指引条目为占位，不写办理条件、材料与时间。
 */
import { SITE, LANDMARKS } from './data.js';
import { renderCard, renderSectionTitle, formatPending } from './components.js';
import { mount } from './app.js';

/** 官方站点名称取自事实卡；图书馆名称从 LANDMARKS 按 id 取用 */
const libraryName = (() => {
  const item = LANDMARKS.find((landmark) => landmark.id === 'yifu-library');
  return item ? item.name : 'TODO(待核)';
})();

const GUIDE_ITEMS = [
  { title: '学籍与成绩办理', rows: [['办理入口', 'TODO(待核)'], ['材料清单', 'TODO(待核)'], ['办公时间', 'TODO(待核)']] },
  { title: '宿舍与后勤报修', rows: [['办理入口', 'TODO(待核)'], ['材料清单', 'TODO(待核)'], ['办公时间', 'TODO(待核)']] },
  { title: '网络与账号服务', rows: [['办理入口', 'TODO(待核)'], ['材料清单', 'TODO(待核)'], ['办公时间', 'TODO(待核)']] },
  { title: '证明与用印办理', rows: [['办理入口', 'TODO(待核)'], ['材料清单', 'TODO(待核)'], ['办公时间', 'TODO(待核)']] }
];

/** 简易转义，避免文本破坏 DOM 结构 */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/** 单个分组：h3 标题 + 描述 + 卡片列表 */
function renderGroup(title, desc, cards) {
  return `
    <article class="service-group">
      <h3>${esc(title)}</h3>
      <p class="service-desc">${esc(desc)}</p>
      <ul class="service-cards">${cards.map((card) => `<li>${card}</li>`).join('')}</ul>
    </article>`;
}

/** 1. 官方站点：renderCard 识别 http(s) 后自动补外链属性与提示 */
function renderOfficial() {
  return renderGroup('官方站点', '仅收录宪法白名单域名。', [
    renderCard({ title: '学校官网', desc: '学校信息以此为准。', href: SITE.officialSite }),
    renderCard({ title: '招生网', desc: '招生信息以此为准。', href: SITE.admissionsSite })
  ]);
}

/** 学习资源：站内入口可用，官方子域待核 */
function renderLearning() {
  return renderGroup('学习资源', '官方子域具体地址尚未登记，本站不接入。', [
    renderCard({ title: libraryName, desc: '馆藏与开放安排待核。' }),
    renderCard({ title: '教学系统入口', desc: '官方子域地址待核，核实并写入白名单后方可接入。' }),
    renderCard({ title: '学院与专业', desc: '查看已收录的教学单位名录。', href: 'colleges.html' })
  ]);
}

/** 生活服务：站内入口 + 已核实电话 */
function renderLife() {
  return renderGroup('生活服务', '站内导览入口可用；具体服务事项待核。', [
    renderCard({ title: '校园导览', desc: '查看自绘示意图与地标列表。', href: 'campus.html' }),
    renderCard({ title: '校园生活', desc: '学生视角的日常片段，设施细节待核。', href: 'life.html' }),
    renderCard({ title: '校历与日历', desc: '示意节点，非官方校历。', href: 'calendar.html' }),
    renderCard({ title: '学校电话', desc: `${SITE.phone}（取自事实卡「官方入口」；具体服务事项待核）` })
  ]);
}

/** 办事指引：条目全部为待核占位 */
function renderGuide() {
  const cards = GUIDE_ITEMS.map((item) => {
    const rows = item.rows.map(([label, value]) => `
      <div><dt>${esc(label)}</dt><dd class="is-pending">${formatPending(value)}</dd></div>`).join('');
    return `
      <article class="guide-card">
        <h4>${esc(item.title)}</h4>
        <dl class="guide-facts">${rows}</dl>
      </article>`;
  });
  return renderGroup('办事指引', '本站不办理事务；下列条目仅为占位。', cards);
}

/** 2. 分组状态表与外链说明 */
function renderNotice() {
  return `
    ${renderSectionTitle({
      eyebrow: '入口说明',
      title: '分组状态与外链规范',
      desc: '官方站点外的具体地址尚未登记；本站不采集信息，也不代替官方办理。'
    })}
    <table class="service-table">
      <caption>服务分组当前状态（未登记项统一标注为待核角标）</caption>
      <thead>
        <tr><th scope="col">分组</th><th scope="col">已接入</th><th scope="col">待核内容</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">官方站点</th><td>学校官网、招生网</td><td>无</td></tr>
        <tr><th scope="row">学习资源</th><td>站内学院与专业入口</td><td>图书馆服务信息、教学系统官方子域 ${formatPending('TODO(待核)')}</td></tr>
        <tr><th scope="row">生活服务</th><td>站内导览入口、学校电话</td><td>具体服务事项 ${formatPending('TODO(待核)')}</td></tr>
        <tr><th scope="row">办事指引</th><td>无</td><td>办理入口、材料清单、办公时间 ${formatPending('TODO(待核)')}</td></tr>
      </tbody>
    </table>
    <details class="service-details">
      <summary>外链规则</summary>
      <p>外链仅使用 <abbr title="${esc(SITE.enName)}">${esc(SITE.abbr)}</abbr> 白名单域名 https://www.cjlu.edu.cn 与 https://zs.cjlu.edu.cn，统一带「跳转官方站点」可见提示、target="_blank" 与 rel="noopener noreferrer"。其余官方子域需核实并写入白名单后方可接入。</p>
    </details>`;
}

/** 页面初始化：只渲染 main 内的两个 section */
export function initServices() {
  mount('#groups', `
    ${renderSectionTitle({
      eyebrow: '常用入口',
      title: '入口分组',
      desc: '四组入口仅做整理与跳转；未核实项标注为待核角标，不提供办理功能。'
    })}
    <div class="service-grid">
      ${renderOfficial()}
      ${renderLearning()}
      ${renderLife()}
      ${renderGuide()}
    </div>`);
  mount('#notice', renderNotice());
}
