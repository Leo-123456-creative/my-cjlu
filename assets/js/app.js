/**
 * 页面统一初始化：公共组件注入、主题、URL 参数工具、菜单、回到顶部、
 * 懒加载、时间轴入场动效与 Toast。页面脚本只需调用 initPage({ activeKey, breadcrumb })。
 * 约束：不改动组件渲染函数签名；不在本文件写死色值，交互样式只用 tokens 变量。
 */
import { renderHeader, renderBreadcrumb, renderFooter } from './components.js';
import { SITE } from './data.js';

/** 挂载工具：把 HTML 字符串写入指定容器，容器不存在时静默跳过 */
export function mount(selector, html) {
  const container = document.querySelector(selector);
  if (!container) return null;
  container.innerHTML = html;
  return container;
}

/* ========== URL 参数工具：刷新保持 + 浏览器后退 ========== */

/** 读取当前 URL 查询参数，无 window 时返回空集合 */
export function getQueryParams() {
  try {
    return new URLSearchParams(window.location.search || '');
  } catch (error) {
    return new URLSearchParams();
  }
}

/**
 * 写入查询参数。用户主动操作用 pushState（可后退），初始化同步用 replaceState。
 * 空值参数会被删除，避免 URL 里留下无意义的键。
 */
export function setQueryParams(params = {}, mode = 'push') {
  try {
    const url = new URL(window.location.href);
    Object.entries(params).forEach(([key, value]) => {
      if (value === '' || value === null || typeof value === 'undefined') url.searchParams.delete(key);
      else url.searchParams.set(key, String(value));
    });
    const state = Object.assign({}, window.history.state || {});
    const target = `${url.pathname}${url.search}${url.hash}`;
    if (mode === 'replace') window.history.replaceState(state, '', target);
    else window.history.pushState(state, '', target);
  } catch (error) {
    // file:// 等受限环境不支持 history API 时静默降级，页内交互仍然生效
  }
}

/** 订阅浏览器前进 / 后退 */
export function onQueryChange(handler) {
  if (typeof handler === 'function') window.addEventListener('popstate', handler);
}

/* ========== 主题 ========== */
const THEME_KEY = 'cjlu-theme';

function getPreferredTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch (error) {
    // 禁用存储时忽略，退回系统偏好
  }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const toggle = document.querySelector('.theme-toggle');
  if (!toggle) return;
  const isDark = theme === 'dark';
  toggle.setAttribute('aria-pressed', String(isDark));
  toggle.setAttribute('aria-label', isDark ? '切换到亮色模式' : '切换到暗色模式');
  toggle.innerHTML = isDark
    ? '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>'
    : '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 15.5A8.5 8.5 0 1 1 8.5 4a7 7 0 0 0 11.5 11.5z"/></svg>';
}

function initTheme() {
  applyTheme(getPreferredTheme());

  const toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        // 禁用存储时仅本次生效
      }
    });
  }

  /** 用户未显式选择时，系统主题变化实时跟随 */
  const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  if (media && typeof media.addEventListener === 'function') {
    media.addEventListener('change', (event) => {
      let saved = null;
      try {
        saved = localStorage.getItem(THEME_KEY);
      } catch (error) {
        // 忽略
      }
      if (saved !== 'dark' && saved !== 'light') applyTheme(event.matches ? 'dark' : 'light');
    });
  }
}

/* ========== Toast：可访问状态提示 ========== */
let toastTimer = null;

/** 显示一条 role="status" 的提示；重复调用会重置计时 */
export function showToast(message) {
  let toast = document.querySelector('.site-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'site-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.setAttribute('aria-atomic', 'true');
    const style = toast.style;
    style.setProperty('position', 'fixed');
    style.setProperty('inset-block-end', 'var(--space-6)');
    style.setProperty('inset-inline-start', '50%');
    style.setProperty('transform', 'translateX(-50%) translateY(var(--space-4))');
    style.setProperty('padding', 'var(--space-3) var(--space-5)');
    style.setProperty('background-color', 'var(--color-primary-deep)');
    style.setProperty('color', 'var(--color-bg)');
    style.setProperty('border', 'var(--border-width-1) solid var(--color-accent)');
    style.setProperty('border-radius', 'var(--radius-sm)');
    style.setProperty('box-shadow', 'var(--shadow-md)');
    style.setProperty('font-size', 'var(--fs-sm)');
    style.setProperty('z-index', 'var(--z-toast)');
    style.setProperty('opacity', '0');
    style.setProperty('visibility', 'hidden');
    style.setProperty('transition', 'opacity var(--duration-fast) var(--easing-standard), transform var(--duration-fast) var(--easing-standard)');
    document.body.appendChild(toast);
  }

  toast.textContent = String(message ?? '');
  toast.style.setProperty('visibility', 'visible');
  toast.style.setProperty('opacity', '1');
  toast.style.setProperty('transform', 'translateX(-50%) translateY(0)');

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.style.setProperty('opacity', '0');
    toast.style.setProperty('transform', 'translateX(-50%) translateY(var(--space-4))');
    window.setTimeout(() => toast.style.setProperty('visibility', 'hidden'), 200);
  }, 2400);
}

/** 复制文本：优先 Clipboard API，失败时回退到 textarea + execCommand */
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (error) {
    // 回退到兼容方案
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.setProperty('position', 'fixed');
    area.style.setProperty('opacity', '0');
    document.body.appendChild(area);
    area.focus();
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch (error) {
    return false;
  }
}

/** 为白名单官方外链追加复制按钮，并在复制后给出可访问 Toast */
function addCopyButton(link, href) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'icon-btn copy-link-btn';
  button.setAttribute('aria-label', `复制官方链接：${href}`);
  button.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 5H6a2 2 0 0 0-2 2v9"/></svg>';
  button.addEventListener('click', async () => {
    const ok = await copyText(href);
    showToast(ok ? '官方链接已复制到剪贴板。' : '复制失败，请手动复制链接。');
  });
  link.insertAdjacentElement('afterend', button);
}

/* ========== 移动端菜单：焦点陷阱 / Esc / 遮罩点击 / aria-expanded ========== */
const MENU_ICON = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const CLOSE_ICON = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

function initMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  if (!toggle || !nav) return;

  // 遮罩由脚本创建，样式只引用 tokens 变量，不在 CSS 文件里改动视觉设计
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  const overlayStyle = overlay.style;
  overlayStyle.setProperty('position', 'fixed');
  overlayStyle.setProperty('inset', '0');
  overlayStyle.setProperty('background-color', 'var(--color-primary-deep)');
  overlayStyle.setProperty('opacity', '0');
  overlayStyle.setProperty('visibility', 'hidden');
  overlayStyle.setProperty('pointer-events', 'none');
  overlayStyle.setProperty('z-index', 'var(--z-header)');
  overlayStyle.setProperty('transition', 'opacity var(--duration-normal) var(--easing-standard)');
  document.body.appendChild(overlay);

  let lastFocused = null;
  const focusableItems = () => Array.from(
    nav.querySelectorAll('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])')
  ).filter((element) => element.getClientRects().length > 0);

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    toggle.innerHTML = open ? CLOSE_ICON : MENU_ICON;
    overlayStyle.setProperty('opacity', open ? '0.4' : '0');
    overlayStyle.setProperty('visibility', open ? 'visible' : 'hidden');
    overlayStyle.setProperty('pointer-events', open ? 'auto' : 'none');
    document.body.style.setProperty('overflow', open ? 'hidden' : '');

    if (open) {
      lastFocused = document.activeElement;
      window.setTimeout(() => {
        const items = focusableItems();
        if (items.length) items[0].focus();
      }, 0);
    } else if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
      lastFocused = null;
    }
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  overlay.addEventListener('click', () => setOpen(false));

  document.addEventListener('keydown', (event) => {
    if (toggle.getAttribute('aria-expanded') !== 'true') return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      toggle.focus();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = focusableItems();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 640 && toggle.getAttribute('aria-expanded') === 'true') setOpen(false);
  });
}

/* ========== 回到顶部：滚动超过 600px 出现 ========== */
function initBackToTop() {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'back-to-top';
  button.setAttribute('aria-label', '回到顶部');
  button.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V5M6 11l6-6 6 6"/></svg>';
  document.body.appendChild(button);

  const onScroll = () => {
    button.classList.toggle('is-visible', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  button.addEventListener('click', () => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
}

/** 当前年份：替换页脚中的年份占位 */
function initYear() {
  document.querySelectorAll('[data-footer-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
}

/* ========== 外链规范化 + 官方链接复制 ========== */
function enhanceExternalLinks(root) {
  const links = [];
  if (root.tagName === 'A') links.push(root);
  if (typeof root.querySelectorAll === 'function') {
    root.querySelectorAll('a[href^="http"]').forEach((link) => links.push(link));
  }

  links.forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (!/^https?:\/\//i.test(href)) return;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
    if (!link.textContent.includes('跳转官方站点')) {
      const hint = document.createElement('span');
      hint.className = 'external-hint';
      hint.textContent = '（跳转官方站点）';
      link.appendChild(hint);
    }
    if (link.dataset.copyBound === 'true') return;
    link.dataset.copyBound = 'true';
    if (href === SITE.officialSite || href === SITE.admissionsSite) addCopyButton(link, href);
  });
}

/** 兼容旧调用：页面初始化时先规范化页脚外链，页面级外链由页面脚本自行写全属性 */
function initExternalLinks() {
  enhanceExternalLinks(document.body);
}

/* ========== 懒加载与时间轴入场动效 ========== */

/** 为 img 与正文内联 SVG 补齐 loading / decoding 属性（已显式声明的不覆盖） */
function enhanceLazyMedia(root) {
  const media = [];
  if (root.tagName === 'IMG') media.push(root);
  if (root.tagName === 'svg' && root.hasAttribute('viewBox') && !root.closest('.site-header, .site-footer')) {
    media.push(root);
  }
  if (typeof root.querySelectorAll === 'function') {
    root.querySelectorAll('img, svg').forEach((element) => {
      if (element.tagName === 'IMG') media.push(element);
      else if (element.hasAttribute('viewBox') && !element.closest('.site-header, .site-footer')) media.push(element);
    });
  }
  media.forEach((element) => {
    if (!element.hasAttribute('loading')) element.setAttribute('loading', 'lazy');
    if (!element.hasAttribute('decoding')) element.setAttribute('decoding', 'async');
  });
}

const revealProcessed = new WeakSet();
let revealObserver = null;

/**  observer 在完成揭示或页面卸载时断开，不遗留观察器 */
function ensureRevealObserver() {
  if (revealObserver) return revealObserver;
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      element.style.setProperty('opacity', '1');
      element.style.setProperty('transform', 'none');
      element.classList.remove('is-reveal-pending');
      element.classList.add('is-revealed');
      revealObserver.unobserve(element);
    });
    if (!document.querySelector('.is-reveal-pending')) {
      revealObserver.disconnect();
      revealObserver = null;
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  return revealObserver;
}

/** 时间轴节点进入视口时淡入；减少动效或无支持时直接显示 */
function enhanceTimelineReveal(root) {
  const targets = [];
  if (root.matches && root.matches('.timeline-item, .stage-item')) targets.push(root);
  if (typeof root.querySelectorAll === 'function') {
    root.querySelectorAll('.timeline-item, .stage-item').forEach((element) => targets.push(element));
  }

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  targets.forEach((element) => {
    if (revealProcessed.has(element)) return;
    revealProcessed.add(element);
    if (reduce || typeof IntersectionObserver === 'undefined') {
      element.classList.add('is-revealed');
      return;
    }
    element.classList.add('is-reveal-pending');
    element.style.setProperty('opacity', '0');
    element.style.setProperty('transform', 'translateY(var(--space-4))');
    element.style.setProperty('transition', 'opacity var(--duration-normal) var(--easing-standard), transform var(--duration-normal) var(--easing-standard)');
    ensureRevealObserver().observe(element);
  });
}

let mutationObserver = null;

/** 页面脚本在 initPage 之后才渲染 <main>，因此用 MutationObserver 补齐动态节点 */
function initEnhancements() {
  const enhance = (node) => {
    if (!node || node.nodeType !== 1) return;
    enhanceLazyMedia(node);
    enhanceExternalLinks(node);
    enhanceTimelineReveal(node);
  };

  enhance(document.body);

  if (typeof MutationObserver !== 'undefined') {
    mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => enhance(node));
      });
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
  }

  window.addEventListener('pagehide', () => {
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
    if (mutationObserver) {
      mutationObserver.disconnect();
      mutationObserver = null;
    }
  }, { once: true });
}

/**
 * 统一初始化入口。
 * @param {{activeKey?:string, breadcrumb?:Array<{label:string, href?:string}>}} config
 */
export function initPage({ activeKey = '', breadcrumb = [] } = {}) {
  mount('#site-header', renderHeader(activeKey));
  mount('#site-breadcrumb', renderBreadcrumb(breadcrumb));
  mount('#site-footer', renderFooter());

  initTheme();
  initMenu();
  initYear();
  initExternalLinks();
  initBackToTop();
  initEnhancements();
}
