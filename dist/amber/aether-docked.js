/*! Aether UI v2.1.0-alpha24 | theme: amber | MIT License | Author: Danny Liang */
const AetherDocked = (() => {
/**
 * Aether UI · Docked Console Shell (static rail)
 *
 * A second shell variant for hosts that already own their layout CSS (Console).
 * It renders the same DOM/ids/classes the host uses, so styles and behaviour do
 * not drift when the markup moves into Aether.
 */

function renderDockedShell({
  version = 'dev',
  author = '',
  icon = () => '',
  layout = 'large',
  open = true,
  themeId = 'iris',
  brand = { eyebrow: '', name: '', title: '' },
  shortcuts = [],
  islandGradient = ['#ff3b7f', '#38bdf8', '#a855f7'],
  ballGradient = ['#ff3b7f', '#38bdf8', '#a855f7', '#4ae3a8'],
  logDock = { label: '运行日志', hint: '实时同步' },
  floating = { toTop: '回到顶部', resume: '继续当前步骤', pause: '暂停任务' },
  ball = { label: '', title: '' }
} = {}) {
  const layoutClass = layout === 'small' ? ' portrait' : '';
  const compactClass = layout !== 'large' ? ' compact-layout' : '';
  const hidden = open ? '' : ' hidden';
  const stops = (colors, offsets) => colors.map((color, index) =>
    `          <stop offset="${offsets[index]}%" stop-color="${color}"></stop>`).join('\n');
  const islandStops = stops(islandGradient, [0, 50, 100]);
  const ballStops = stops(ballGradient, [0, 38, 72, 100]);
  const shortcutsHtml = shortcuts.map(({ id, label, title, ariaLabel }) =>
    `          <button class="aether-win-btn merchant-shortcut" id="${id}" type="button" title="${title}"${ariaLabel ? ` aria-label="${ariaLabel}"` : ''}>${label}</button>`).join('\n');
  return `
  <div class="island-aura" id="islandAura" hidden aria-hidden="true">
    <div class="island-aura-halo"><div class="island-aura-rotor"><div class="island-aura-spinner"></div></div></div>
    <div class="island-aura-glow"></div>
  </div>
  <div class="console${layoutClass}${compactClass}" id="console" data-layout="${layout}" data-aether-theme="${themeId}" data-theme="light" data-aura="default"${hidden}>
    <button class="menu-backdrop" id="menuBackdrop" type="button" tabindex="-1" aria-label="关闭菜单"></button>
    <aside class="rail" id="toolMenu" aria-label="任务菜单">
      <button class="brand" id="homeBtn" type="button" title="${brand.title}" aria-label="${brand.title}">
        <span class="brand-mark">${icon('logo')}</span>
        <span class="brand-text">
          <span class="brand-eyebrow">${brand.eyebrow}</span>
          <span class="brand-name">${brand.name}</span>
        </span>
      </button>
      <nav class="nav" id="nav"></nav>
      <div class="rail-foot">
        <div class="rail-status"><span class="dot-live"></span><span>life.douyin.com 已连接</span></div>
        <div class="rail-credit">Built by <b>${author}</b><br>Aether / Iris · v${version}</div>
      </div>
    </aside>
    <header class="topbar" id="topbar">
      <div class="top-left">
        <button class="menu-toggle" id="menuToggle" type="button" aria-label="打开任务菜单" aria-expanded="false" aria-controls="toolMenu"><span></span><span></span><span></span></button>
        <div class="island-status-slot">
          <span class="run-pill" id="runPill" role="status" aria-live="polite"><span class="pill-dot"></span><span id="runPillText">空闲</span></span>
          <div class="island-progress" id="islandProgress" hidden title="当前任务进度">
            <svg class="island-ring" viewBox="0 0 28 28" aria-hidden="true">
              <defs>
                <linearGradient id="lkIslandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
${islandStops}
                </linearGradient>
              </defs>
              <circle class="island-track" cx="14" cy="14" r="11"></circle>
              <circle class="island-fill" id="islandProgArc" cx="14" cy="14" r="11"></circle>
            </svg>
            <span class="island-pct" id="islandProgText">0%</span>
          </div>
        </div>
        <span class="crumb" id="crumb">总览</span>
        <span class="dot-sep"></span>
        <span class="page-state" id="pageState">正在识别页面</span>
      </div>
      <div class="top-right">
        <div class="top-shortcuts">${shortcutsHtml}</div>
        <div class="top-controls">
          <button class="aether-win-btn" id="themeBtn" title="切换主题">${icon('moon')}</button>
          <button class="aether-win-btn" id="minBtn" title="最小化">${icon('minus')}</button>
          <button class="aether-win-btn" id="layoutBtn" title="切换小布局" aria-label="切换小布局">${icon('layers')}</button>
          <button class="aether-win-btn close" id="closeBtn" title="关闭到悬浮球">${icon('close')}</button>
        </div>
      </div>
    </header>
    <div class="content-stage" aria-hidden="true"></div>
    <main class="content" id="content"></main>
    <div class="content-scrollbar" id="contentScrollbar" hidden aria-hidden="true"><div class="content-scrollbar-thumb" id="contentScrollbarThumb"></div></div>
    <div class="module-float" id="moduleFloat">
    <section class="log-dock" id="logDock" hidden aria-label="实时运行日志">
      <div class="log-dock-head"><span>${logDock.label}</span><span>${logDock.hint}</span></div>
      <pre class="log-dock-lines" id="logDockLines" tabindex="0" aria-label="运行日志内容"></pre>
    </section>
    <div class="floating-actions" id="floatingActions" title="拖动移动操作区" hidden>
      <button class="to-top" id="toTop" type="button" title="回到顶部">${icon('chevron', 'up')}<span>${floating.toTop}</span></button>
      <button class="aether-btn" id="floatingResume" type="button" hidden>${icon('rotate')} ${floating.resume}</button>
      <button class="aether-btn danger stop-task" id="floatingPause" type="button" hidden>${icon('pause')} ${floating.pause}</button>
    </div>
    </div>
    <div class="resize-side" id="resizeSide" title="左右拖动切换大、中、小布局"></div>
    <div class="resize-left" id="resizeLeft" title="左右拖动切换大、中、小布局"></div>
    <div class="resize-top" id="resizeTop" title="上下拖动调整窗口高度"></div>
    <div class="resize-bottom" id="resizeBottom" title="上下拖动调整窗口高度"></div>
    <div class="resize" id="resize" title="左右切换布局，上下调整高度"></div>
    <div class="resize resize-top-left" id="resizeTopLeft" title="左上角拖动调整窗口大小"></div>
    <div class="resize resize-top-right" id="resizeTopRight" title="右上角拖动调整窗口大小"></div>
    <div class="resize resize-bottom-left" id="resizeBottomLeft" title="左下角拖动调整窗口大小"></div>
    <button class="home-bar" id="homeBar" type="button" aria-label="回到灵动岛"><span></span></button>
  </div>
  <button class="ball" id="ball" hidden title="${ball.title}" aria-label="${ball.title}">
    <span class="ball-aura" aria-hidden="true"><span class="ball-aura-spinner"></span></span>
    <svg class="ball-ring" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lkBallGrad" x1="0%" y1="0%" x2="100%" y2="100%">
${ballStops}
        </linearGradient>
      </defs>
      <circle class="track" cx="32" cy="32" r="28"></circle>
      <circle class="prog" id="ballProg" cx="32" cy="32" r="28"></circle>
    </svg>
    <span class="ball-spark">${icon('logo')}</span>
    <span class="ball-label">${ball.label}</span>
    <span class="ball-dot"></span>
  </button>
  <div class="aether-toasts" id="toasts"></div>
`;
}

/** Element ids the docked shell promises to the host. */
const DOCKED_SHELL_REFS = Object.freeze({
  consoleEl: 'console',
  navEl: 'nav',
  contentEl: 'content',
  topbarEl: 'topbar',
  crumbEl: 'crumb',
  pageStateEl: 'pageState',
  runPillEl: 'runPill',
  runPillTextEl: 'runPillText',
  islandAuraEl: 'islandAura',
  islandProgressEl: 'islandProgress',
  islandProgArcEl: 'islandProgArc',
  islandProgTextEl: 'islandProgText',
  ballEl: 'ball'
});

/**
 * Render the docked shell into a shadow root and return its element refs.
 * The optional `style` is injected ahead of the markup, preserving host CSS.
 */
function mountDockedShell(shadow, { style = '', refs = DOCKED_SHELL_REFS, ...options } = {}) {
  shadow.innerHTML = (style ? `<style>${style}</style>` : '') + renderDockedShell(options);
  const elements = {};
  for (const [key, id] of Object.entries(refs)) elements[key] = shadow.getElementById(id);
  return elements;
}
/**
 * Aether UI · Bottom home-bar gesture (iOS style)
 *
 * Tap collapses, dragging follows the finger but never above the content
 * stage's bottom edge; reaching that edge collapses immediately.
 */
function installHomeBarGesture({
  barEl,
  getContentBottom,
  onDismiss,
  isDisabled = () => false
}) {
  let drag = null;
  let moved = false;

  const reset = () => {
    barEl.classList.remove('is-dragging');
    barEl.style.translate = '';
    barEl.style.opacity = '';
    barEl.style.transition = '';
  };
  const dismiss = () => {
    reset();
    if (!isDisabled()) onDismiss?.();
  };

  barEl.addEventListener('click', () => {
    if (moved) { moved = false; return; }
    dismiss();
  });
  barEl.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || isDisabled()) return;
    const limit = Math.max(0, Math.round(barEl.getBoundingClientRect().top - getContentBottom()));
    drag = { y: event.clientY, pointerId: event.pointerId, limit };
    moved = false;
    barEl.classList.add('is-dragging');
    barEl.setPointerCapture?.(event.pointerId);
    event.preventDefault();
  });
  barEl.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const dy = Math.max(-drag.limit, Math.min(0, event.clientY - drag.y));
    if (Math.abs(dy) > 4) moved = true;
    barEl.style.translate = `-50% ${dy}px`;
    barEl.style.opacity = String(1 - Math.min(.55, Math.abs(dy) / Math.max(40, drag.limit * 2)));
    if (drag.limit > 0 && dy <= -drag.limit + 1) {
      drag = null;
      dismiss();
    }
  });
  const end = (event) => {
    if (!drag) return;
    drag = null;
    barEl.classList.remove('is-dragging');
    if (event && barEl.hasPointerCapture?.(event.pointerId)) barEl.releasePointerCapture(event.pointerId);
    barEl.style.transition = 'translate 220ms cubic-bezier(.22,.72,.28,1), opacity 220ms ease';
    barEl.style.translate = '-50% 0';
    barEl.style.opacity = '1';
    setTimeout(() => { barEl.style.transition = ''; }, 240);
  };
  barEl.addEventListener('pointerup', end);
  barEl.addEventListener('pointercancel', end);

  return { destroy() { reset(); } };
}

/** Ping-pong layout order: small → medium → large → medium → small. */
function createLayoutCycler({ getLayout, setLayout, order = ['small', 'medium', 'large'] }) {
  let direction = 1;
  return {
    next() {
      const current = getLayout();
      const index = order.indexOf(current);
      if (index < 0) { direction = 1; setLayout(order[Math.min(1, order.length - 1)]); return; }
      if (index === 0) direction = 1;
      if (index === order.length - 1) direction = -1;
      const nextIndex = Math.max(0, Math.min(order.length - 1, index + direction));
      setLayout(order[nextIndex]);
    }
  };
}

/** Double-click the title bar to cycle layouts (ping-pong). */
function installTitleLayoutCycle({ element, cycler, shouldIgnore = () => false }) {
  const onDoubleClick = (event) => {
    if (event.button !== 0 || event.target.closest?.('button') || shouldIgnore()) return;
    event.preventDefault();
    cycler.next();
  };
  element.addEventListener('dblclick', onDoubleClick);
  return { destroy() { element.removeEventListener('dblclick', onDoubleClick); } };
}
return {renderDockedShell, mountDockedShell, DOCKED_SHELL_REFS, installHomeBarGesture, createLayoutCycler, installTitleLayoutCycle};
})();
