/**
 * 关于本站 · 页面级脚本。
 * 免责声明逐字取自 data.js 的 SITE.disclaimer（与宪法第 1 条一致）。
 * 来源清单逐字摘自 docs/CONTENT.md「已核实事实卡」的来源列与「待授权素材清单」。
 * 非白名单来源只以文字列出，不做链接；反馈邮箱使用 SITE.email 占位。
 */
import { SITE } from './data.js';
import { renderSectionTitle, renderPendingBadge, formatPending } from './components.js';
import { mount } from './app.js';

/** 外链统一属性：页面内容在 initPage 扫描之后渲染，故必须自行写全 */
const externalAttrs = 'target="_blank" rel="noopener noreferrer"';
const externalHint = '（跳转官方站点）';

/** 事实卡来源列的去重标签，保留原文写法，不改写为别的名称 */
const SOURCE_LABELS = [
  '官网',
  'https://www.cjlu.edu.cn/zgjlj/xwz2025/xxzl1.htm',
  'https://www.cjlu.edu.cn/info/1101/61623.htm',
  '官网学校总览',
  '阳光高考',
  '官网 / 阳光高考',
  '阳光高考 / 院校库',
  '官网 / 2026 级新生开学典礼致辞',
  '官网"我最喜爱的校园景观"',
  '官网思政网 / 校园景观',
  '两处来源不一致（ESI 口径冲突，待核）'
];

/** 已登记的自摄照片，取自 docs/CONTENT.md「待授权素材清单」 */
const PHOTOS = [
  'library.jpg',
  'metrology-museum.jpg',
  'sunmoon-lake.jpg',
  'autumn-road.jpg',
  'huanyu-building.jpg',
  'jialiang-hall.jpg'
];

/** 自绘 SVG 素材 */
const SVGS = ['ruler-mark.svg', 'sundial.svg', 'balance.svg'];

/** 简易转义，避免文本破坏 DOM 结构 */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}

/** 1. 建站说明 */
function renderIntro() {
  return `
    ${renderSectionTitle({
      eyebrow: '站点定位',
      title: '谁做了这个站',
      desc: '本站是学生与校友制作的非官方展示与导览站点，与学校官方发布渠道没有隶属关系。'
    })}
    <div class="contact-intro">
      <p>本站用于展示已核实的校情信息与自绘校园导览内容，方便访客快速了解校园。本站不是学校官方网站，不提供官方发布、登录、教务办理或数据采集功能。</p>
      <p>事实性内容只取自 docs/CONTENT.md 的「已核实事实卡」；文档没有的项目标注 ${renderPendingBadge()}，不编造、不推测、不使用约数代替。</p>
      <p>需要权威信息时，请访问学校官网或招生网：</p>
      <ul class="contact-official">
        <li><a href="${esc(SITE.officialSite)}" ${externalAttrs}>${esc(SITE.officialSite)}<span class="external-hint">${externalHint}</span></a></li>
        <li><a href="${esc(SITE.admissionsSite)}" ${externalAttrs}>${esc(SITE.admissionsSite)}<span class="external-hint">${externalHint}</span></a></li>
      </ul>
    </div>`;
}

/** 2. 免责声明：SITE.disclaimer 逐字输出 */
function renderDisclaimer() {
  return `
    ${renderSectionTitle({
      eyebrow: '声明',
      title: '非官方免责声明',
      desc: '以下文字与全站页脚声明逐字一致，取自 data.js 的 SITE.disclaimer。'
    })}
    <blockquote class="disclaimer-block">
      <p>${esc(SITE.disclaimer)}</p>
      <footer>依据：docs/PROJECT_CONSTITUTION.md 第 1 条；核实与收录日期 2026-12-08。</footer>
    </blockquote>
    <p class="contact-note">本站不转载官方正文、不发布招生政策与新闻；页面中的演示数据均已明确标注「演示数据」。</p>`;
}

/** 3. 来源致谢：官方来源文字清单 + 自摄照片 + 自绘 SVG */
function renderSources() {
  const labels = SOURCE_LABELS.map((label) => `<li class="u-mono">${esc(label)}</li>`).join('');
  const photos = PHOTOS.map((name) => `<li><code>${esc(name)}</code></li>`).join('');
  const svgs = SVGS.map((name) => `<li><code>${esc(name)}</code></li>`).join('');

  return `
    ${renderSectionTitle({
      eyebrow: '致谢',
      title: '数据与素材来源',
      desc: '事实来源逐字摘自 docs/CONTENT.md；非白名单来源仅作文字登记，不建立外链。'
    })}
    <div class="source-layout">
      <article class="source-block">
        <h3>官方与公开来源</h3>
        <p>下列标签照抄事实卡「来源」列，未登记具体网址的来源保持原样。</p>
        <ul class="source-list">${labels}</ul>
      </article>
      <article class="source-block">
        <h3>自摄照片</h3>
        <p>以下照片均为本人自摄，已授权本站使用，来源与授权状态登记于 docs/CONTENT.md「待授权素材清单」。</p>
        <ul class="source-list">${photos}</ul>
      </article>
      <article class="source-block">
        <h3>自绘 SVG</h3>
        <p>以下素材由本站自绘，只使用 currentColor 与设计令牌，不含外部资源请求。</p>
        <ul class="source-list">${svgs}</ul>
      </article>
    </div>`;
}

/** 4. 反馈入口：邮箱为 SITE.email 占位，不采集表单数据 */
function renderFeedback() {
  return `
    ${renderSectionTitle({
      eyebrow: '联系',
      title: '反馈入口',
      desc: '本站没有后端，不提供在线表单，也不采集个人信息。'
    })}
    <address class="contact-address">
      <dl>
        <div><dt>反馈邮箱</dt><dd><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></dd></div>
        <div><dt>邮箱状态</dt><dd class="is-pending">${formatPending('TODO(待核)：当前为占位地址，待替换为作者实际邮箱。')}</dd></div>
      </dl>
    </address>
    <p class="contact-note">发送邮件即使用你自己的邮件客户端，本站不记录邮件内容。</p>`;
}

/** 5. 素材授权说明 */
function renderLicense() {
  return `
    ${renderSectionTitle({
      eyebrow: '授权',
      title: '素材使用规则',
      desc: '本站不使用学校官网或公众号的图片、校徽与字体文件。'
    })}
    <details class="license-details" open>
      <summary>查看素材授权细则</summary>
      <ul>
        <li>所有照片均为本站作者自摄，已在 docs/CONTENT.md 登记来源「本人自摄」、授权状态「已授权本站使用」。</li>
        <li>装饰图形为本站自绘 SVG 或页面内联 SVG，不使用第三方图标库与外部字体。</li>
        <li>不下载、不转载学校官网或公众号的图片、校徽、字体文件；学校名称与信息仅作非官方展示引用。</li>
        <li>如你是相关素材权利人并希望调整使用方式，请通过上方占位邮箱联系；邮箱替换后此入口即可生效。</li>
      </ul>
    </details>`;
}

/** 页面初始化：只渲染 main 内的五个 section */
export function initContact() {
  mount('#intro', renderIntro());
  mount('#disclaimer', renderDisclaimer());
  mount('#sources', renderSources());
  mount('#feedback', renderFeedback());
  mount('#license', renderLicense());
}
