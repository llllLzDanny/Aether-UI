import { createAutoSaveManager } from '../storage/autosave.js';
/**
 * Aether UI · Standalone Userscript Console Shell (Full Aether Interaction)
 *
 * Complete floating window interaction & motion system:
 * - Theme (`iris` | `amber` | custom) × Mode (`light` | `dark` | `system`)
 * - 8-direction resize (four edges and four corners) + centered symmetric resize
 * - Double-click resize edges (width toggles large<->small, height toggles min<->max)
 * - 3-tier layout hysteresis snapping (large / medium / small) + 280ms FLIP choreography
 * - Topbar drag + double-click topbar to toggle Dynamic Island + layout toggle button
 * - Hover-only zero-reflow icon rail + sliding active highlight + hover-open portrait drawer + Escape close
 * - Two-stage Dynamic Island liquid spring morph + 420ms dual-track 3D Ball flight morph
 * - Draggable 3D Floating Ball (5px click-vs-drag threshold) + Alt+Shift+L global hotkey
 * - Custom draggable overlay scrollbar + floating Back-to-Top pill + smooth <details> accordions
 */

import { DEFAULT_THEME, getTheme, renderThemeCSS } from '../tokens/themes.js';
import { getAura, renderAuraCSS } from '../tokens/aura.js';
import { createModeController } from '../tokens/mode.js';
import { installSpringControls } from '../motion/spring.js';
import { animateDepthTransition, clearDepthHandoff } from '../motion/depth.js';
import { createWindowMorphController } from '../motion/island.js';
import { installIslandRestoreGesture } from './docked-island.js';
import { captureResponsiveMotion, finishResponsiveMotion, installDetailsMotion } from '../motion/responsive.js';
import { installOverlayScrollbar } from './scrollbar.js';
import { icon } from './icons.js';
import { createToastManager } from './toast.js';
import { createConfirmDialog } from './confirm.js';
import { createPageOverlays, installDecoupledSelects } from '../components/primitives.js';
import { installSlowTextSelection } from '../motion/text-selection.js';
import { installAuraDialogs } from './aura-dialog.js';
import { installHomeBarGesture, createLayoutCycler, installTitleLayoutCycle } from './home-bar.js';

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

const aetherInstances = new WeakMap();
const DEFAULT_HOTKEY = Object.freeze({ alt: true, shift: true, ctrl: false, meta: false, code: 'KeyL', key: 'l', label: 'Alt+Shift+L' });
function normalizeHotkey(option) {
  if (!option) return null;
  if (option === true) return DEFAULT_HOTKEY;
  if (typeof option === 'object') {
    const code = typeof option.code === 'string' ? option.code : '';
    const key = typeof option.key === 'string' ? option.key.toLowerCase() : (code.startsWith('Key') && code.length === 4 ? code[3].toLowerCase() : '');
    if (!code && !key) return null;
    const alt = Boolean(option.alt), shift = Boolean(option.shift), ctrl = Boolean(option.ctrl), meta = Boolean(option.meta);
    const keyLabel = option.key ? option.key.toUpperCase() : (code.startsWith('Key') ? code.slice(3) : code);
    const label = typeof option.label === 'string' && option.label ? option.label : [ctrl && 'Ctrl', alt && 'Alt', shift && 'Shift', meta && 'Meta', keyLabel].filter(Boolean).join('+');
    return Object.freeze({ alt, shift, ctrl, meta, code, key, label });
  }
  return null;
}
export const AETHER_GEOMETRY = Object.freeze({ widths: Object.freeze({ large: 1180, medium: 780, small: 460 }), heights: Object.freeze({ large: 800, medium: 720, small: 760 }), minWidth: 280, minHeight: 160, centerThreshold: 24 });

export function createAetherConsole(options = {}) {
  const {
    id = 'aether-ui-host',
    theme: initialTheme = DEFAULT_THEME,
    aura: initialAura = 'default',
    mode: initialMode = 'light',
    brand = { eyebrow: 'Aether UI', name: 'Aether Console', version: '2.3.6', author: 'Danny Liang', icon: 'console' },
    statusText = 'Ready',
    railFooter = '',
    toastPlacement = 'top',
    ballLabel = 'Aether',
    ballPos: initialBallPos = null,
    layout: initialLayout = 'large',
    height,
    geometry = {},
    restoreHost = false,
    hotkey = true,
    pages: pageDefinitions = [],
    depthDuration = 480,
    persistence = null,
    initialPage = null,
    css = '',
    container = document.body,
    onThemeChange = null,
    onModeChange = null
  } = options;

  const flattenPages = (items, parentId) => items.flatMap(p => Array.isArray(p.children) ? flattenPages(p.children, p.id) : [parentId ? {...p, parentId} : p]);
  const pages = flattenPages(pageDefinitions);
  let saved = {};
  try { saved = persistence?.load?.() || {}; } catch {}
  const previousHost = document.getElementById(id);
  if (previousHost) { aetherInstances.get(previousHost)?.destroy(); previousHost.remove(); }

  const host = document.createElement('div');
  host.id = id;
  container.append(host);
  const shadow = host.attachShadow({ mode: 'open' });

  let currentTheme = getTheme(saved.theme || initialTheme).id;
  let currentAura = getAura(saved.aura || initialAura).id;
  let currentPageId = (pages.some(p => p.id === saved.activePage) ? saved.activePage : initialPage) || pages[0]?.id || null;
  let pageOverlays = null;
  let minimized = false;
  let open = true;
  let thinking = false;
  let layout = ['large', 'medium', 'small'].includes(saved.layout || initialLayout) ? (saved.layout || initialLayout) : 'large';
  const widths = {...AETHER_GEOMETRY.widths, ...geometry.widths};
  const minWidth = geometry.minWidth ?? AETHER_GEOMETRY.minWidth, minHeight = geometry.minHeight ?? AETHER_GEOMETRY.minHeight;
  let layoutHeights = {...AETHER_GEOMETRY.heights, ...geometry.heights};
  for (const tier of Object.keys(layoutHeights)) if(Number.isFinite(saved.layoutHeights?.[tier])) layoutHeights[tier]=saved.layoutHeights[tier];
  if(Number.isFinite(height)) layoutHeights[layout]=height;
  let resizePreviewWidth = null;
  let layoutTimer = null;

  const targetWidthFor = (tier) => Math.min(widths[tier] || 960, Math.max(1, window.innerWidth - 16));
  const initW = targetWidthFor(layout);
  const initH = Math.min(layoutHeights[layout], Math.max(1, window.innerHeight - 16));

  let rect = {
    width: initW,
    height: initH,
    left: Math.max(16, Math.round((window.innerWidth - initW) / 2)),
    top: Math.max(8, Math.round((window.innerHeight - initH) / 2)-8)
  };
  let ballPos = { right: 26, bottom: 26, ...(initialBallPos && typeof initialBallPos === 'object' ? initialBallPos : {}), ...saved.ballPos };
  const resolvedHotkey = normalizeHotkey(hotkey);
  const closeTitle = resolvedHotkey ? `收起至 3D 悬浮球 (${resolvedHotkey.label})` : '收起至 3D 悬浮球';
  if(Number.isFinite(saved.left))rect.left=saved.left;
  if(Number.isFinite(saved.top))rect.top=saved.top;
  if(Number.isFinite(saved.height))layoutHeights[layout]=saved.height;
  const autoSave=createAutoSaveManager({onError:error=>console.error('[Aether AutoSave]',error)});
  const stateWriter=autoSave.create({interval:160,read:()=>({theme:currentTheme,mode:modeController.getMode(),layout,left:rect.left,top:rect.top,width:rect.width,height:rect.height,layoutHeights:{...layoutHeights},activePage:currentPageId,open,minimized,ballPos:{...ballPos}}),write:value=>persistence?.save?.(value),readBack:persistence?.load?()=>persistence.load():undefined});
  const saveState=()=>stateWriter.save();
  const unbindAutoSave=autoSave.bind(shadow);

  const ringGradId = `aetherRingGrad-${Math.random().toString(36).slice(2, 8)}`;
  // Accept a consumer-owned logo (SVG/HTML) while keeping the built-in icon fallback.
  const hasCustomBrandMark = typeof brand.mark === 'string' && Boolean(brand.mark.trim());
  const brandMark = hasCustomBrandMark ? brand.mark : icon(brand.icon || 'console');
  const railExtra = typeof railFooter === 'string' && railFooter.trim() ? `<div class="aether-rail-extra">${railFooter}</div>` : '';
  const toastInside = toastPlacement !== 'bottom';

  const initPortrait = layout === 'small' || initW < 560;

  shadow.innerHTML = `
    <style id="aetherBaseStyle">${css}</style>
    <style id="aetherCustomThemeStyle"></style>
    <div class="aether-island-aura" id="islandAura" hidden aria-hidden="true">
      <div class="aether-island-aura-halo"><div class="aether-island-aura-rotor"><div class="aether-island-aura-spinner"></div></div></div>
      <div class="aether-island-aura-glow"></div>
    </div>
    <div class="aether-console is-booting${initPortrait ? ' portrait' : ''}" id="console" data-aether-theme="${currentTheme}" data-theme="light" data-layout="${layout}">
      <button class="aether-menu-backdrop" id="menuBackdrop" type="button" aria-label="Close navigation"></button>
      <aside class="aether-rail" id="rail" aria-label="Navigation">
        <button class="aether-brand" id="brandBtn" type="button">
          <span class="aether-brand-mark${hasCustomBrandMark ? ' is-custom' : ''}">${brandMark}</span>
          <span class="aether-brand-text">
            <span class="aether-brand-eyebrow">${brand.eyebrow || 'Aether UI'}</span>
            <span class="aether-brand-name">${brand.name || 'Aether Console'}</span>
          </span>
        </button>
        <div class="aether-nav-stack">
          <div class="aether-nav-collapsed-rail" id="navCollapsed" aria-hidden="true"></div>
          <nav class="aether-nav" id="nav">
            <div class="aether-nav-slider" id="navSlider" aria-hidden="true"></div>
          </nav>
        </div>
        <div class="aether-rail-foot">
          <div class="aether-rail-status"><span class="aether-dot-live"></span><span id="railStatus">${statusText}</span></div>
          <div>${brand.author ? `Built by <b>${brand.author}</b><br>` : ''}<span id="themeCredit"></span> · v${brand.version || '1.5.8'}</div>
          ${railExtra}
        </div>
      </aside>
      <header class="aether-topbar" id="topbar" title="拖动移动窗口 · 双击切换灵动岛">
        <div class="aether-top-left">
          <button class="aether-menu-toggle" id="menuToggle" type="button" aria-label="Menu">${icon('menu')}</button>
          <div class="aether-status-slot" id="statusSlot">
            <span class="aether-pill" id="statusPill" role="status" aria-live="polite"><span class="aether-pill-dot"></span><span id="statusPillText">空闲</span></span>
            <div class="aether-island-progress" id="islandProgress" hidden>
              <svg class="aether-island-ring" viewBox="0 0 28 28" aria-hidden="true">
                <defs>
                  <linearGradient id="${ringGradId}" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color: var(--aether-ring-stop-1)"></stop>
                    <stop offset="50%" style="stop-color: var(--aether-ring-stop-2)"></stop>
                    <stop offset="100%" style="stop-color: var(--aether-ring-stop-3)"></stop>
                  </linearGradient>
                </defs>
                <circle class="aether-island-track" cx="14" cy="14" r="11"></circle>
                <circle class="aether-island-fill" id="islandArc" cx="14" cy="14" r="11" stroke="url(#${ringGradId})"></circle>
              </svg>
              <span class="aether-island-pct" id="islandPct">0%</span>
              <svg class="aether-island-check" viewBox="0 0 28 28" aria-hidden="true">
                <path class="aether-island-check-path" pathLength="1" d="M8.4 14.4 12.2 18.1 19.8 10.3"></path>
              </svg>
            </div>
          </div>
          <span class="aether-crumb" id="crumb">${brand.name || 'Overview'}</span>
          <span class="aether-page-state" id="pageState" hidden></span>
        </div>
        <div class="aether-top-right">
          <div class="aether-shortcuts" id="shortcuts"></div>
          <div class="aether-top-controls">
            <button class="aether-win-btn" id="modeBtn" type="button" title="切换外观模式 (light / dark / system)">${icon('sun')}</button>
            <button class="aether-win-btn" id="minBtn" type="button" title="收起至灵动岛">${icon('minus')}</button>
            <button class="aether-win-btn" id="layoutBtn" type="button" title="切换大/小布局">${icon(layout === 'small' ? 'maximize' : 'restore')}</button>
            <button class="aether-win-btn close" id="closeBtn" type="button" title="${closeTitle}">${icon('close')}</button>
          </div>
        </div>
      </header>
      <div class="aether-stage-wrap">
        <main class="aether-content" id="content"></main>
        <div class="aether-scrollbar" id="scrollbar" hidden aria-hidden="true">
          <div class="aether-scrollbar-thumb" id="scrollbarThumb"></div>
        </div>
        <button class="aether-to-top" id="toTop" type="button" title="回到顶部">${icon('arrowUp')}<span>顶部</span></button>
      </div>
      <div class="aether-resize-left" id="resizeLeft" title="左右拖动切换大/中/小布局 · 双击快速切换"></div>
      <div class="aether-resize-right" id="resizeRight" title="左右拖动切换大/中/小布局 · 双击快速切换"></div>
      <div class="aether-resize-top" id="resizeTop" title="上下拖动调整高度 · 双击最大/恢复"></div>
      <div class="aether-resize-bottom" id="resizeBottom" title="上下拖动调整高度 · 双击最大/恢复"></div>
      <div class="aether-resize-se" id="resizeSe" title="拖动调整窗口尺寸"></div>
      <div class="aether-resize-nw" id="resizeNw" title="拖动调整窗口尺寸"></div>
      <div class="aether-resize-ne" id="resizeNe" title="拖动调整窗口尺寸"></div>
      <div class="aether-resize-sw" id="resizeSw" title="拖动调整窗口尺寸"></div>
      <button class="aether-home-bar" id="aetherHomeBar" type="button" aria-label="回到灵动岛"><span></span></button>
      ${toastInside ? '<div class="aether-toasts" id="toasts" data-toast-placement="top"></div>' : ''}
    </div>
    <button class="aether-ball" id="ball" hidden type="button" data-aether-theme="${currentTheme}" data-theme="light" title="单击打开控制台 · 拖动可移动位置">
      <span class="aether-ball-aura" aria-hidden="true"><span class="aether-ball-aura-spinner"></span></span>
      <svg class="aether-ball-ring" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="${ringGradId}-ball" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color: var(--aether-ring-stop-1)"></stop>
            <stop offset="50%" style="stop-color: var(--aether-ring-stop-2)"></stop>
            <stop offset="100%" style="stop-color: var(--aether-ring-stop-3)"></stop>
          </linearGradient>
        </defs>
        <circle class="aether-ball-track" cx="32" cy="32" r="28"></circle>
        <circle class="aether-ball-fill" id="ballArc" cx="32" cy="32" r="28" stroke="url(#${ringGradId}-ball)"></circle>
      </svg>
      ${icon(brand.icon || 'spark')}
      <span class="aether-ball-label">${ballLabel}</span>
    </button>
    ${toastInside ? '' : '<div class="aether-toasts" id="toasts" data-toast-placement="bottom"></div>'}
  `;

  const consoleEl = shadow.getElementById('console');
  const customThemeStyle = shadow.getElementById('aetherCustomThemeStyle');
  const islandAuraEl = shadow.getElementById('islandAura');
  const railEl = shadow.getElementById('rail');
  const navCollapsedEl = shadow.getElementById('navCollapsed');
  const navEl = shadow.getElementById('nav');
  const navSliderEl = shadow.getElementById('navSlider');
  const contentEl = shadow.getElementById('content');
  const topbarEl = shadow.getElementById('topbar');
  const crumbEl = shadow.getElementById('crumb');
  const statusSlotEl = shadow.getElementById('statusSlot');
  const statusPillEl = shadow.getElementById('statusPill');
  const statusPillTextEl = shadow.getElementById('statusPillText');
  const islandProgressEl = shadow.getElementById('islandProgress');
  const islandArcEl = shadow.getElementById('islandArc');
  const islandPctEl = shadow.getElementById('islandPct');
  const modeBtn = shadow.getElementById('modeBtn');
  const minBtn = shadow.getElementById('minBtn');
  const layoutBtn = shadow.getElementById('layoutBtn');
  const closeBtn = shadow.getElementById('closeBtn');
  const menuToggle = shadow.getElementById('menuToggle');
  const menuBackdrop = shadow.getElementById('menuBackdrop');
  const ballEl = shadow.getElementById('ball');
  const ballArcEl = shadow.getElementById('ballArc');
  const toTopEl = shadow.getElementById('toTop');
  const toast = createToastManager(shadow.getElementById('toasts'));
  const confirm = createConfirmDialog(consoleEl);

  const isHorizontallyCentered = (l, w) => Math.abs((l + w / 2) - window.innerWidth / 2) <= (geometry.centerThreshold ?? AETHER_GEOMETRY.centerThreshold);

  let auraFade = null, auraTarget = false, auraLocked = false, auraFrame = 0;
  const setAuraVisible = (visible, immediate = false) => {
    if (!immediate && auraTarget === visible && (auraFade || islandAuraEl.hidden === !visible)) return;
    const from = islandAuraEl.hidden ? 0 : Number(getComputedStyle(islandAuraEl).opacity || 0);
    if (auraFade) { auraFade.onfinish = null; auraFade.cancel(); auraFade = null; }
    auraTarget = visible;
    islandAuraEl.classList.toggle('is-active', visible);
    if (immediate || !islandAuraEl.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      islandAuraEl.hidden = !visible; return;
    }
    islandAuraEl.hidden = false;
    const anim = islandAuraEl.animate([{opacity:from},{opacity:visible?1:0}], {
      duration:visible?280:220,easing:'cubic-bezier(.22,.72,.28,1)',fill:'forwards'
    });
    auraFade = anim;
    anim.onfinish = () => {
      if (auraFade !== anim) return;
      islandAuraEl.hidden = !visible; auraFade = null; anim.cancel();
    };
  };
  const syncAuraPosition = () => {
    if (consoleEl.classList.contains('island-morphing')) { setAuraVisible(false,true); return; }
    if (auraLocked) {
      if (!thinking || document.hidden) setAuraVisible(false,true);
      return;
    }
    if (!open || !thinking || document.hidden) {
      setAuraVisible(false,!open || document.hidden); return;
    }
    const r = consoleEl.getBoundingClientRect();
    if (!r.width || !r.height) return;
    islandAuraEl.classList.remove('layout-transition');
    islandAuraEl.classList.toggle('minimized',minimized);
    Object.assign(islandAuraEl.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:getComputedStyle(consoleEl).borderRadius});
    // Match Console: always keep aura spinner diameter covering the live window during resize/layout transitions.
    const size = Math.ceil(Math.hypot(r.width + 48, r.height + 48) * 1.06) + 'px';
    if (islandAuraEl.style.getPropertyValue('--aether-aura-size') !== size) islandAuraEl.style.setProperty('--aether-aura-size', size);
    if ((consoleEl.classList.contains('layout-transition') || consoleEl.classList.contains('is-resizing')) && !auraFrame) {
      auraFrame = requestAnimationFrame(() => { auraFrame = 0; syncAuraPosition(); });
    }
    setAuraVisible(true);
  };

  const syncNavSlider = () => {
    let active = navEl.querySelector('.aether-nav-item.active');
    for (let group=active?.parentElement?.closest('details'); group; group=group.parentElement?.closest('details')) {
      if (!(branchAnimations.get(group)?.target ?? group.open) || (!consoleEl.classList.contains('portrait') && !railEl.matches(':hover'))) active=group.querySelector(':scope > summary') || active;
    }
    if (!active) {
      navSliderEl.style.opacity = '0';
      return;
    }
    if (!active.offsetParent || !active.offsetHeight) return;
    navSliderEl.style.opacity = '1';
    navSliderEl.style.height = `${active.offsetHeight || 40}px`;
    let top = 0;
    for (let item = active; item && item !== navEl; item = item.offsetParent) top += item.offsetTop;
    navSliderEl.style.transitionDuration = branchAnimations.size ? '0ms, 0ms, 180ms' : '';
    navSliderEl.style.transform = `translate3d(0, ${top}px, 0)`;
  };

  const branchAnimations = new Map();
  let navFrame = 0;
  const trackNav = () => {
    syncNavSlider();
    if (branchAnimations.size && !navFrame) navFrame = requestAnimationFrame(() => { navFrame = 0; trackNav(); });
  };
  const nativeBranchTransition = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('interpolate-size', 'allow-keywords') && CSS.supports('selector(details::details-content)');
  const setBranch = (branch, target, animate = true) => {
    const old = branchAnimations.get(branch);
    if ((old?.target ?? branch.open) === target && (animate || !old)) return;
    old?.animation.cancel();
    branchAnimations.delete(branch);
    if (nativeBranchTransition) {
      branch.open = target;
      syncNavSlider();
      if (animate) trackNav();
      return;
    }
    const body = branch.lastElementChild;
    const from = body.getBoundingClientRect().height;
    branch.open = true;
    const to = target ? body.getBoundingClientRect().height : 0;
    if (!animate || !body.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(from-to)<1) {
      branch.open = target; syncNavSlider(); return;
    }
    const animation = body.animate([{height:from+'px'},{height:to+'px'}], {duration:420,easing:'cubic-bezier(.25,.65,.25,1)',fill:'both'});
    const entry = {animation,target};
    branchAnimations.set(branch,entry);
    animation.onfinish = () => {
      if (branchAnimations.get(branch)!==entry) return;
      branch.open=target; branchAnimations.delete(branch); animation.cancel(); syncNavSlider();
    };
    trackNav();
  };
  const collapseBranches = (animate = true) => {
    for (const branch of navEl.querySelectorAll('details.aether-nav-branch')) setBranch(branch,false,animate);
    navEl.scrollTo({top:0,behavior:animate?'smooth':'instant'});
    syncNavSlider();
  };
  const openActivePath = (animate = false) => {
    const activeItem = navEl.querySelector('.aether-nav-item.active');
    if (!activeItem) return;
    for (let branch = activeItem.parentElement?.closest('details.aether-nav-branch'); branch; branch = branch.parentElement?.closest('details.aether-nav-branch')) {
      setBranch(branch, true, animate);
    }
    syncNavSlider();
  };
  const setMenuOpen = (nextOpen, restoreFocus = false) => {
    const expanded = Boolean(nextOpen) && consoleEl.classList.contains('portrait') && !minimized &&
      !consoleEl.classList.contains('is-resizing') && !consoleEl.classList.contains('layout-transition');
    if (!expanded && (consoleEl.classList.contains('menu-open') || minimized || consoleEl.classList.contains('is-resizing') || consoleEl.classList.contains('layout-transition'))) collapseBranches();
    consoleEl.classList.toggle('menu-open', expanded);
    if (expanded) openActivePath(false);
    menuToggle.setAttribute('aria-expanded', String(expanded));
    menuToggle.setAttribute('aria-label', expanded ? '关闭任务菜单' : '打开任务菜单');
    railEl.inert = consoleEl.classList.contains('portrait') && !expanded;
    contentEl.inert = expanded;
    if (expanded) syncNavSlider();
    if (restoreFocus) menuToggle.focus();
    pageOverlays?.refresh();
  };

  let railRevealAnim = null;

  const applyGeometry = () => {
    if (minimized) {
      const islandW = Math.min(468, window.innerWidth - 16);
      const left = clamp(Math.round((window.innerWidth - islandW) / 2), 8, Math.max(8, window.innerWidth - islandW - 8));
      consoleEl.style.left = `${left}px`;
      consoleEl.style.top = '12px';
      consoleEl.style.width = `${islandW}px`;
      consoleEl.style.height = '54px';
    } else {
      const displayW = resizePreviewWidth ?? targetWidthFor(layout);
      const displayH = layoutHeights[layout] || rect.height;
      rect.width = clamp(displayW, Math.min(minWidth,window.innerWidth-16), Math.max(1,window.innerWidth - 16));
      rect.height = clamp(displayH, Math.min(minHeight,window.innerHeight-16), Math.max(1,window.innerHeight - 16));
      rect.left = clamp(rect.left, -rect.width + 160, Math.max(12, window.innerWidth - 160));
      rect.top = clamp(rect.top, 8, Math.max(8, window.innerHeight - 64));
      consoleEl.style.left = `${Math.round(rect.left)}px`;
      consoleEl.style.top = `${Math.round(rect.top)}px`;
      consoleEl.style.width = `${Math.round(rect.width)}px`;
      consoleEl.style.height = `${Math.round(rect.height)}px`;
      const layoutChanged = consoleEl.dataset.layout !== layout;
      consoleEl.dataset.layout = layout;
      const nextPortrait = layout === 'small' || rect.width < 560;
      const portraitChanged = consoleEl.classList.contains('portrait') !== nextPortrait;
      if (portraitChanged) {
        collapseBranches(false);
        railRevealAnim?.cancel();
        consoleEl.classList.toggle('portrait', nextPortrait);
        if (!nextPortrait) {
          consoleEl.classList.remove('menu-open');
          contentEl.inert = false;
        }
        if (!nextPortrait && !consoleEl.classList.contains('island-morphing') && typeof railEl.animate === 'function' &&
            !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
          railRevealAnim = railEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.22, .8, .25, 1)' });
        }
      }
      railEl.inert = nextPortrait && !consoleEl.classList.contains('menu-open');
      layoutBtn.title = layout === 'small' ? '切换大布局' : '切换小布局';
      layoutBtn.setAttribute('aria-label', layoutBtn.title);
      layoutBtn.innerHTML = icon(layout === 'small' ? 'maximize' : 'restore');
      if (layoutChanged) host.dispatchEvent(new CustomEvent('aether-layout-change', { detail: { layout } }));
      syncNavSlider();
    }
    syncAuraPosition();
    scrollbar.sync();
    pageOverlays?.refresh();
  };

  const setLayout = (nextLayout) => {
    const target = ['large', 'medium', 'small'].includes(nextLayout) ? nextLayout : 'large';
    if (target === layout && !minimized) return;
    if (minimized) { setMinimized(false); return; }

    const prevRect = consoleEl.getBoundingClientRect();
    const centered = isHorizontallyCentered(prevRect.left, prevRect.width);
    const centerX = prevRect.left + prevRect.width / 2;
    const flipSnapshot = captureResponsiveMotion(consoleEl, layout, target, { open, minimized });
    // Carry the current height across width tiers.
    if (prevRect.height > 0) layoutHeights[target] = prevRect.height;

    layout = target;
    const nextW = targetWidthFor(layout);
    rect.width = nextW;
    if (centered) rect.left = clamp(Math.round(centerX - nextW / 2), 12, Math.max(12, window.innerWidth - nextW - 12));
    else rect.left = clamp(rect.left, 12, Math.max(12, window.innerWidth - nextW - 12));

    delete consoleEl.dataset.resizeAxis;
    consoleEl.classList.add('layout-transition');
    setMenuOpen(false);
    applyGeometry();
    finishResponsiveMotion(consoleEl, flipSnapshot); saveState();

    clearTimeout(layoutTimer);
    layoutTimer = setTimeout(() => {
      consoleEl.classList.remove('layout-transition');
      syncAuraPosition();
      scrollbar.sync();
    }, 360);
  };

  const homeBarEl = shadow.getElementById('aetherHomeBar');
  installHomeBarGesture({
    barEl: homeBarEl,
    getContentBottom: () => contentEl.getBoundingClientRect().bottom,
    onDismiss: () => setMinimized(true),
    isDisabled: () => minimized
  });
  const layoutCycler = createLayoutCycler({ getLayout: () => layout, setLayout });
  installTitleLayoutCycle({
    element: topbarEl,
    cycler: layoutCycler,
    shouldIgnore: () => !!dragState || !!resizeState || minimized
  });

  const scrollbar = installOverlayScrollbar({
    consoleEl,
    contentEl,
    trackEl: shadow.getElementById('scrollbar'),
    thumbEl: shadow.getElementById('scrollbarThumb'),
    isVisible: () => open && !minimized && !consoleEl.classList.contains('menu-open')
  });

  const syncModeIcon = (mode, resolved) => {
    const iconName = mode === 'system' ? 'monitor' : resolved === 'dark' ? 'moon' : 'sun';
    modeBtn.innerHTML = icon(iconName);
    modeBtn.title = `外观模式: ${mode} (${resolved})`;
  };

  const applyResolvedAttributes = (themeId, resolvedMode) => {
    host.setAttribute('data-aether-theme', themeId);
    host.setAttribute('data-theme', resolvedMode);
    host.setAttribute('data-aura', currentAura);
    consoleEl.setAttribute('data-aether-theme', themeId);
    consoleEl.setAttribute('data-theme', resolvedMode);
    consoleEl.setAttribute('data-aura', currentAura);
    ballEl.setAttribute('data-aether-theme', themeId);
    ballEl.setAttribute('data-theme', resolvedMode);
    ballEl.setAttribute('data-aura', currentAura);
    islandAuraEl.setAttribute('data-theme', resolvedMode);
    islandAuraEl.setAttribute('data-aether-theme', themeId);
    islandAuraEl.setAttribute('data-aura', currentAura);
    const themeObj = getTheme(themeId);
    const auraObj = getAura(currentAura);
    shadow.getElementById("themeCredit").textContent = themeObj.name.replace("Aether ", "Aether / ");
    if (brand.followTheme) shadow.querySelector(".aether-brand-name").textContent = themeObj.name;
    const builtThemes = typeof AETHER_BUILT_THEMES !== 'undefined' ? AETHER_BUILT_THEMES : ['iris', 'amber'];
    const customThemeCSS = !builtThemes.includes(themeId) ? renderThemeCSS(themeObj) : '';
    const customAuraCSS = (currentAura !== 'default' && currentAura !== 'off') ? renderAuraCSS(auraObj) : '';
    customThemeStyle.textContent = [customThemeCSS, customAuraCSS].filter(Boolean).join('\n');
  };

  const modeController = createModeController(saved.mode || initialMode, ({ mode, resolved }) => {
    applyResolvedAttributes(currentTheme, resolved);
    syncModeIcon(mode, resolved);
    host.dispatchEvent(new CustomEvent("aether-mode-change", { detail: { mode, resolved } }));
    onModeChange?.({ mode, resolved });
  });

  applyResolvedAttributes(currentTheme, modeController.getResolved());
  syncModeIcon(modeController.getMode(), modeController.getResolved());

  const setTheme = (themeId) => {
    const resolvedTheme = getTheme(themeId);
    currentTheme = resolvedTheme.id;
    applyResolvedAttributes(currentTheme, modeController.getResolved());
    onThemeChange?.(resolvedTheme); saveState();
    return resolvedTheme;
  };

  const setAura = (auraId = 'default') => {
    const resolvedAura = getAura(auraId);
    currentAura = resolvedAura.id;
    applyResolvedAttributes(currentTheme, modeController.getResolved());
    saveState();
    return resolvedAura;
  };

  const setMode = (nextMode) => {const result=modeController.setMode(nextMode);saveState();return result;};

  let completeTimer = null, lastProgress = 0, statusMode = 'pill', slotAnims = [];
  const cancelStatusMorph = () => {
    for (const anim of slotAnims) { anim.onfinish = anim.oncancel = null; anim.cancel(); }
    slotAnims = [];
    statusSlotEl.classList.remove('is-morphing');
    statusSlotEl.style.width = '';
  };
  const clearCompleteTransition = () => {
    clearTimeout(completeTimer); completeTimer = null;
    cancelStatusMorph();
    islandProgressEl.classList.remove('is-complete');
  };
  const morphStatusSlot = (targetMode, onDone = null) => {
    const prevMode = statusMode;
    statusMode = targetMode;
    cancelStatusMorph();
    const reduced = document.hidden || !statusSlotEl.isConnected || typeof statusSlotEl.animate !== 'function' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || prevMode === targetMode) {
      statusPillEl.hidden = targetMode === 'ring';
      islandProgressEl.hidden = targetMode === 'pill';
      onDone?.();
      return;
    }
    const fromW = statusSlotEl.getBoundingClientRect().width || (prevMode === 'ring' ? 28 : 62);
    let toW = 28;
    if (targetMode === 'pill') {
      const wasHidden = statusPillEl.hidden;
      statusPillEl.hidden = false;
      toW = Math.ceil(statusPillEl.getBoundingClientRect().width) || 62;
      statusPillEl.hidden = wasHidden;
    }
    statusPillEl.hidden = false;
    islandProgressEl.hidden = false;
    statusSlotEl.classList.add('is-morphing');
    statusSlotEl.style.width = `${fromW}px`;

    const isToRing = targetMode === 'ring';
    const dur = isToRing ? 380 : 420;
    const widthAnim = statusSlotEl.animate(
      [{ width: `${fromW}px` }, { width: `${toW}px` }],
      { duration: dur, easing: 'cubic-bezier(.22, 1.06, .36, 1)', fill: 'forwards' }
    );
    const pillAnim = statusPillEl.animate(
      isToRing
        ? [
            { transform: 'translateY(-50%) scaleX(1) scaleY(1)', opacity: 1, filter: 'blur(0px)', transformOrigin: 'left center' },
            { transform: 'translateY(-50%) scaleX(.46) scaleY(.86)', opacity: 0, filter: 'blur(2px)', transformOrigin: 'left center' }
          ]
        : [
            { transform: 'translateY(-50%) scaleX(.48) scaleY(.88)', opacity: 0, filter: 'blur(2px)', transformOrigin: 'left center', offset: 0 },
            { transform: 'translateY(-50%) scaleX(1.03) scaleY(1.01)', opacity: 1, filter: 'blur(0px)', transformOrigin: 'left center', offset: 0.72 },
            { transform: 'translateY(-50%) scaleX(1) scaleY(1)', opacity: 1, filter: 'blur(0px)', transformOrigin: 'left center', offset: 1 }
          ],
      isToRing
        ? { duration: 210, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'both' }
        : { duration: 380, delay: 55, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' }
    );
    const ringAnim = islandProgressEl.animate(
      isToRing
        ? [
            { transform: 'translateY(-50%) scale(.54)', opacity: 0, filter: 'blur(2px)', transformOrigin: 'center center', offset: 0 },
            { transform: 'translateY(-50%) scale(1.08)', opacity: 1, filter: 'blur(0px)', transformOrigin: 'center center', offset: 0.68 },
            { transform: 'translateY(-50%) scale(1)', opacity: 1, filter: 'blur(0px)', transformOrigin: 'center center', offset: 1 }
          ]
        : [
            { transform: 'translateY(-50%) scale(1)', opacity: 1, filter: 'blur(0px)', transformOrigin: 'center center' },
            { transform: 'translateY(-50%) scale(.6)', opacity: 0, filter: 'blur(2px)', transformOrigin: 'center center' }
          ],
      isToRing
        ? { duration: 360, delay: 45, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' }
        : { duration: 210, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'both' }
    );
    slotAnims = [widthAnim, pillAnim, ringAnim];
    widthAnim.onfinish = () => {
      if (!slotAnims.includes(widthAnim)) return;
      cancelStatusMorph();
      statusPillEl.hidden = isToRing;
      islandProgressEl.hidden = !isToRing;
      onDone?.();
    };
  };

  const setThinking = (active, { progress = null, label = null, completed = false } = {}) => {
    const wasThinking = thinking;
    thinking = Boolean(active);
    ballEl.classList.toggle('is-thinking', thinking);
    const indeterminate = thinking && (progress === null || progress < 0 || !Number.isFinite(progress));
    const ballPct = thinking ? (indeterminate ? 12 : Math.max(2,clamp(progress, 0, 100))) : 0;
    ballEl.classList.toggle('indeterminate', indeterminate);
    ballArcEl.style.strokeDashoffset = String(2 * Math.PI * 28 * (1 - ballPct / 100));
    ballEl.setAttribute('aria-label', thinking ? (indeterminate ? '打开控制台 · 任务运行中' : `打开控制台 · 任务进度 ${Math.round(ballPct)}%`) : '打开控制台');

    if (thinking) {
      clearCompleteTransition();
      statusPillTextEl.textContent = label || '运行中';
      const pct = indeterminate ? 28 : clamp(Math.round(progress), 0, 100);
      lastProgress = indeterminate ? 0 : pct;
      islandArcEl.style.strokeDashoffset = String(69.115 * (1 - Math.max(6,pct) / 100));
      islandPctEl.textContent = indeterminate ? '…' : `${pct}%`;
      islandProgressEl.classList.toggle('indeterminate', indeterminate);
      morphStatusSlot('ring');
    } else if (completed || (wasThinking && lastProgress >= 100)) {
      lastProgress = 0;
      clearCompleteTransition();
      islandProgressEl.classList.remove('indeterminate');
      islandArcEl.style.strokeDashoffset = '0';
      islandPctEl.textContent = '100%';
      morphStatusSlot('ring');
      void islandProgressEl.offsetWidth;
      islandProgressEl.classList.add('is-complete');
      const idleLabel = label || '空闲';
      completeTimer = setTimeout(() => {
        completeTimer = null;
        statusPillTextEl.textContent = idleLabel;
        morphStatusSlot('pill', () => islandProgressEl.classList.remove('is-complete'));
      }, 1350);
    } else {
      lastProgress = 0;
      clearCompleteTransition();
      statusPillTextEl.textContent = label || '空闲';
      morphStatusSlot('pill');
    }
    syncAuraPosition();
  };

  let taskState = {status:"idle"};
  const setTaskState = (next = {}) => {
    taskState = {...next};
    const running = next.status === "running", paused = next.status === "paused";
    const done = next.status === "completed" || next.status === "done";
    const known = Number.isFinite(next.total) && next.total > 0 && Number.isFinite(next.completed);
    const pct = known ? clamp(next.completed / next.total * 100,0,100) : null;
    const label = [next.name || (paused ? "已暂停" : running ? "运行中" : "空闲"), known ? next.completed+"/"+next.total : running ? "…" : ""].filter(Boolean).join(" ");
    setThinking(running,{progress:pct,label:done ? "空闲" : label,completed:done});
    consoleEl.dataset.taskState = done ? "idle" : (next.status || "idle");
    if(paused && known){ ballArcEl.style.strokeDashoffset=String(2*Math.PI*28*(1-pct/100)); statusPillEl.hidden=true; islandProgressEl.hidden=false; islandPctEl.textContent=Math.round(pct)+"%"; islandArcEl.style.strokeDashoffset=String(69.115*(1-pct/100)); }
    for(const item of navEl.querySelectorAll("[data-page]")) item.classList.toggle("task-running",running && item.dataset.page===next.moduleId);
    const runningRoot = running && next.moduleId ? topBranchForPage.get(next.moduleId) : null;
    for(const item of navCollapsedEl.querySelectorAll(".aether-nav-collapsed-item")) item.classList.toggle("task-running", Boolean(runningRoot && item.dataset.branchKey === runningRoot));
    pageOverlays?.refresh();
  };
  const setPageState = (label, tone="muted") => {const el=shadow.getElementById("pageState");el.textContent=label||"";el.hidden=!label;el.dataset.tone=tone;};

  const applyMinimizedState = (next) => {
    minimized = Boolean(next);
    consoleEl.classList.toggle('minimized', minimized);
    minBtn.innerHTML = icon(minimized ? 'chevron' : 'minus');
    minBtn.title = minimized ? '展开操作台' : '收起至灵动岛';
    setMenuOpen(false);
    saveState();
  };

  const applyOpenState = (next) => {
    open = Boolean(next);
    consoleEl.classList.toggle('is-hidden', !open);
    ballEl.hidden = open;
    if (open) applyGeometry();
    else syncAuraPosition();
    pageOverlays?.refresh();
    saveState();
  };

  const morphController = createWindowMorphController({
    shadow,
    consoleEl,
    ballEl,
    islandAuraEl,
    getState: () => ({ minimized, open, thinking }),
    lockAura: (locked) => { auraLocked = locked; if (locked && auraFade) { const opacity=getComputedStyle(islandAuraEl).opacity; auraFade.onfinish = null; auraFade.cancel(); auraFade = null; islandAuraEl.style.opacity=opacity; } else if (!locked) { islandAuraEl.style.removeProperty('opacity'); } },
    applyMinimizedState,
    applyOpenState,
    applyGeometry,
    syncAuraPosition
  });

  const setMinimized = (next, opts) => { delete consoleEl.dataset.resizeAxis; clearTimeout(layoutTimer); consoleEl.classList.remove('layout-transition'); cancelAnimationFrame(auraFrame); auraFrame=0; morphController.animateMinimized(next, opts); };
  const setOpen = (next) => {if (!next) collapseBranches(false); clearDepthHandoff(contentEl);morphController.animateWindowToBall(next);};

  let currentDepthDuration = depthDuration;
  let pageCleanup = null;
  const navigate = (pageId, { force = false, axis = 'x' } = {}) => {
    const targetIndex = pages.findIndex((p) => p.id === pageId);
    if (targetIndex < 0) return;
    const hasActiveStage = Boolean(contentEl.querySelector(':scope > :not([data-aether-exiting])'));
    if (!force && pageId === currentPageId && hasActiveStage) {
      setMenuOpen(false);
      return;
    }
    const prevIndex = pages.findIndex((p) => p.id === currentPageId);
    const page = pages[targetIndex];
    currentPageId = page.id;
    saveState();

    crumbEl.textContent = page.label || page.title || page.id;
    for (const btn of navEl.querySelectorAll('.aether-nav-item')) {
      const active = btn.dataset.page === page.id;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current','page'); else btn.removeAttribute('aria-current');
    }
    const activeRoot = topBranchForPage.get(page.id);
    for (const item of navCollapsedEl.querySelectorAll('.aether-nav-collapsed-item')) {
      item.classList.toggle('active', Boolean(activeRoot && item.dataset.branchKey === activeRoot));
    }
    setMenuOpen(false);
    requestAnimationFrame(syncNavSlider);

    autoSave.flushPending();
    pageOverlays?.destroy(); pageOverlays=null;
    pageCleanup?.(); pageCleanup = null;
    const stage = document.createElement('div');
    stage.className = 'aether-page-stage';
    if (typeof page.render === 'function') {
      const res = page.render(stage, api);
      if (typeof res === 'function') pageCleanup = res;
      else if (typeof res === 'string') stage.innerHTML = res;
      else if (res instanceof Node) stage.append(res);
    } else if (typeof page.html === 'string') {
      stage.innerHTML = page.html;
    }

    const direction = axis === 'x' ? -1 : (prevIndex < 0 || targetIndex >= prevIndex ? 1 : -1);
    animateDepthTransition(contentEl, stage, { direction, duration: currentDepthDuration, axis });
    contentEl.scrollTop = 0;
    if(page.logDock || page.floatingActions?.length){
      const source=page.logDock?.selector?stage.querySelector(page.logDock.selector):null;
      pageOverlays=createPageOverlays(contentEl.parentElement,contentEl,{
        source, title:page.logDock?.title,actions:page.floatingActions||[],
        getState:()=>({visible:open&&!minimized&&!consoleEl.classList.contains('menu-open')&&!consoleEl.classList.contains('is-resizing'),running:taskState.status==='running'&&(!taskState.moduleId||taskState.moduleId===page.id),paused:taskState.status==='paused'&&(!taskState.moduleId||taskState.moduleId===page.id)}),
        onAction:id=>{if(id==='top')contentEl.scrollTo({top:0,behavior:'smooth'});else page.onFloatingAction?.(id,api);}
      });
      const overlays=pageOverlays;
      for(const animation of contentEl.getAnimations?.()||[])animation.finished.then(()=>overlays.refresh(),()=>overlays.refresh());
    }
    toTopEl.classList.remove('visible');
    requestAnimationFrame(() => scrollbar.sync());
  };

  const renderNavIcon = (page) => (typeof page.iconSvg === 'string' && page.iconSvg.trim() ? page.iconSvg : icon(page.icon || 'layers'));
  const topBranchForPage = new Map();
  const indexTopBranch = (node, rootKey) => {
    if (Array.isArray(node.children)) {
      for (const child of node.children) indexTopBranch(child, rootKey);
    } else if (node?.id) {
      topBranchForPage.set(node.id, rootKey);
    }
  };
  for (const topDef of pageDefinitions) {
    const key = topDef.id || topDef.label || '';
    indexTopBranch(topDef, key);
    const item = document.createElement('div');
    item.className = 'aether-nav-item aether-nav-collapsed-item';
    item.dataset.branchKey = key;
    item.innerHTML = renderNavIcon(topDef);
    navCollapsedEl.append(item);
  }
  const addNav = (page,parent) => {
    const btn=document.createElement('button');btn.type='button';btn.className='aether-nav-item';btn.dataset.page=page.id;
    btn.insertAdjacentHTML('afterbegin',renderNavIcon(page));
    const label=document.createElement('span');label.className='aether-nav-label';label.textContent=page.label||page.title||page.id;
    btn.append(label);
    btn.addEventListener('click',()=>navigate(page.id));parent.append(btn);
  };
  const buildNav = (definitions, parent) => {
    for (const page of definitions) {
      if (!Array.isArray(page.children)) { addNav(page,parent); continue; }
      const branch=document.createElement('details');branch.className='aether-nav-branch';
      const summary=document.createElement('summary');summary.className='aether-nav-item';
      summary.insertAdjacentHTML('afterbegin',renderNavIcon(page));
      const label=document.createElement('span');label.className='aether-nav-label';label.textContent=page.label||page.id;summary.append(label);
      summary.insertAdjacentHTML('beforeend', icon('chevron', 'aether-nav-branch-chevron'));
      branch.append(summary);
      const body=document.createElement('div');body.className='aether-nav-branch-body';branch.append(body);
      buildNav(page.children,body);
      summary.addEventListener('click', e => {
        e.preventDefault();
        const target=!(branchAnimations.get(branch)?.target ?? branch.open);
        if(target) {
          for(const nested of body.querySelectorAll('details.aether-nav-branch')) setBranch(nested,Boolean(nested.querySelector('.active')),false);
        }
        setBranch(branch,target);
      });
      parent.append(branch);
    }
  };
  buildNav(pageDefinitions,navEl);

  /* ---------- Topbar Drag & Double-Click Dynamic Island ---------- */
  let dragState = null;
  topbarEl.addEventListener('pointerdown', (e) => {
    if (minimized || e.button !== 0 || e.target.closest('button')) return;
    const r = consoleEl.getBoundingClientRect();
    dragState = { x: e.clientX - r.left, y: e.clientY - r.top };
    consoleEl.classList.add('is-dragging');
    e.preventDefault();
  });
  const onDocMove = (e) => {
    if (dragState) {
      rect.left = e.clientX - dragState.x;
      rect.top = e.clientY - dragState.y;
      applyGeometry();
    } else if (resizeState && e.pointerId === resizeState.pointerId) {
      const s = resizeState;
      let pendingResizeMotion = null;
      if (s.axis !== 'height') {
        const maxW = s.centered
          ? Math.max(minWidth, Math.min(s.centerX - 8, window.innerWidth - s.centerX - 8) * 2)
          : Math.max(minWidth, s.edge.includes('left') ? s.right - 8 : window.innerWidth - s.left - 8);
        const dx = (e.clientX - s.x) * (s.edge.includes('left') ? -1 : 1);
        resizePreviewWidth = clamp(s.w + (s.centered ? dx * 2 : dx), Math.min(minWidth, maxW), maxW);
        if (s.centered) rect.left = s.centerX - resizePreviewWidth / 2;
        else if (s.edge.includes('left')) rect.left = s.right - resizePreviewWidth;

        const prevLayout = layout;
        let next = layout;
        if (next === 'large' && resizePreviewWidth < 930) next = 'medium';
        if (next === 'medium' && resizePreviewWidth < 550) next = 'small';
        if (next === 'small' && resizePreviewWidth > 650) next = 'medium';
        if (next === 'medium' && resizePreviewWidth > 1030) next = 'large';
        if (next !== prevLayout) {
          const snap = captureResponsiveMotion(consoleEl, prevLayout, next, { open, minimized });
          layout = next;
          layoutHeights[layout] = rect.height;
          pendingResizeMotion = snap;
        }
      }
      if (s.axis !== 'width') {
        const maxH = Math.max(minHeight, s.edge.includes('top') ? s.bottom - 8 : window.innerHeight - s.top - 8);
        const dy = (e.clientY - s.y) * (s.edge.includes('top') ? -1 : 1);
        const nextH = clamp(s.h + dy, Math.min(minHeight, maxH), maxH);
        layoutHeights[layout] = nextH;
        if (s.edge.includes('top')) rect.top = s.bottom - nextH;
      }
      applyGeometry();
      if (pendingResizeMotion) finishResponsiveMotion(consoleEl,pendingResizeMotion);
    }
  };
  const onDocUp = (e) => {
    if (dragState) {
      dragState = null;
      consoleEl.classList.remove('is-dragging'); saveState();
    }
    if (resizeState && (!e || e.pointerId === resizeState.pointerId)) {
      const s = resizeState;
      const snapMotion = s.axis !== 'height'
        ? captureResponsiveMotion(consoleEl, layout, layout, { open, minimized, allowSameLayout: true })
        : null;
      resizeState = null;
      resizePreviewWidth = null;
      consoleEl.classList.remove('is-resizing');
      consoleEl.style.removeProperty('--aether-resize-cursor');
      if (s.axis !== 'height') {
        const settledW = targetWidthFor(layout);
        if (s.centered) rect.left = clamp(Math.round(s.centerX - settledW / 2), 12, Math.max(12, window.innerWidth - settledW - 12));
        else if (s.edge.includes('left')) rect.left = clamp(Math.round(s.right - settledW), 12, Math.max(12, window.innerWidth - settledW - 12));
      }
      consoleEl.dataset.resizeAxis = s.axis;
      consoleEl.classList.add('layout-transition');
      applyGeometry();
      if (snapMotion) finishResponsiveMotion(consoleEl, snapMotion);
      clearTimeout(layoutTimer);
      layoutTimer = setTimeout(() => {
        consoleEl.classList.remove('layout-transition');
        delete consoleEl.dataset.resizeAxis;
        syncAuraPosition();
        scrollbar.sync();
      }, 360);
      saveState();
      if (s.handle.hasPointerCapture?.(s.pointerId)) s.handle.releasePointerCapture(s.pointerId);
    }
  };
  document.addEventListener('pointermove', onDocMove, { passive: true });
  document.addEventListener('pointerup', onDocUp);
  document.addEventListener('pointercancel', onDocUp);

  /* ---------- 8-Direction Resize + Double-Click Edge Snap ---------- */
  let resizeState = null;
  const resizeHandles = [
    [shadow.getElementById('resizeSe'), 'bottom-right', 'both'],
    [shadow.getElementById('resizeNw'), 'top-left', 'both'],
    [shadow.getElementById('resizeNe'), 'top-right', 'both'],
    [shadow.getElementById('resizeSw'), 'bottom-left', 'both'],
    [shadow.getElementById('resizeRight'), 'right', 'width'],
    [shadow.getElementById('resizeLeft'), 'left', 'width'],
    [shadow.getElementById('resizeBottom'), 'bottom', 'height'],
    [shadow.getElementById('resizeTop'), 'top', 'height']
  ];
  for (const [handle, edge, axis] of resizeHandles) {
    handle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || minimized || resizeState) return;
      const r = consoleEl.getBoundingClientRect();
      clearTimeout(layoutTimer);
      consoleEl.classList.remove('layout-transition');
      delete consoleEl.dataset.resizeAxis;
      consoleEl.classList.add('is-resizing');
      setMenuOpen(false);
      consoleEl.style.setProperty('--aether-resize-cursor', axis === 'width' ? 'ew-resize' : axis === 'height' ? 'ns-resize' : (edge === 'top-right' || edge === 'bottom-left' ? 'nesw-resize' : 'nwse-resize'));
      resizeState = {
        x: e.clientX, y: e.clientY, w: r.width, h: r.height,
        left: r.left, top: r.top, right: r.right, bottom: r.bottom,
        centered: axis !== 'height' && isHorizontallyCentered(r.left, r.width),
        centerX: r.left + r.width / 2,
        edge, axis, handle, pointerId: e.pointerId
      };
      resizePreviewWidth = r.width;
      layoutHeights[layout] = r.height;
      handle.setPointerCapture?.(e.pointerId);
      e.preventDefault();
      e.stopPropagation();
    });
    handle.addEventListener('lostpointercapture', onDocUp);
    handle.addEventListener('dblclick', (e) => {
      if (e.button !== 0 || minimized) return;
      e.preventDefault();
      e.stopPropagation();
      const before = consoleEl.getBoundingClientRect();
      if (axis !== 'height') {
        setLayout(layout === 'large' ? 'small' : 'large');
        if (edge.includes('left') && !isHorizontallyCentered(before.left,before.width)) rect.left = clamp(before.right-targetWidthFor(layout),8,Math.max(8,window.innerWidth-targetWidthFor(layout)-8));
      }
      if (axis !== 'width') {
        const heightSnap = captureResponsiveMotion(consoleEl, layout, layout, { open, minimized, allowSameLayout: true });
        const maxH = Math.min(820, Math.max(minWidth, window.innerHeight - 24));
        const minH = Math.min(540, maxH);
        layoutHeights[layout] = before.height >= maxH - 16 ? minH : maxH;
        if (edge.includes('top')) rect.top = clamp(before.bottom-layoutHeights[layout],8,Math.max(8,window.innerHeight-layoutHeights[layout]-8));
        consoleEl.dataset.resizeAxis = axis;
        consoleEl.classList.add('layout-transition');
        applyGeometry();
        if (heightSnap) finishResponsiveMotion(consoleEl, heightSnap);
        clearTimeout(layoutTimer);
        layoutTimer = setTimeout(() => {consoleEl.classList.remove('layout-transition');delete consoleEl.dataset.resizeAxis;syncAuraPosition();}, 360);
      }
      applyGeometry(); saveState();
    });
  }

  /* ---------- Draggable 3D Floating Ball (5px Drag Threshold) ---------- */
  const applyBallPos = () => {
    const bw = ballEl.offsetWidth || 64;
    const bh = ballEl.offsetHeight || 64;
    ballPos.right = clamp(ballPos.right, 8, Math.max(8, window.innerWidth - bw - 8));
    ballPos.bottom = clamp(ballPos.bottom, 8, Math.max(8, window.innerHeight - bh - 8));
    ballEl.style.right = `${ballPos.right}px`;
    ballEl.style.bottom = `${ballPos.bottom}px`;
  };
  let ballDrag = null;
  let ballWasDragged = false;
  ballEl.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || ballDrag) return;
    const s = getComputedStyle(ballEl);
    ballDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, right: parseFloat(s.right) || 26, bottom: parseFloat(s.bottom) || 26 };
    ballWasDragged = false;
    ballEl.setPointerCapture?.(e.pointerId);
  });
  ballEl.addEventListener('pointermove', (e) => {
    if (!ballDrag || ballDrag.id !== e.pointerId) return;
    const dx = e.clientX - ballDrag.x;
    const dy = e.clientY - ballDrag.y;
    if (!ballWasDragged && Math.hypot(dx, dy) < 5) return;
    ballWasDragged = true;
    ballEl.classList.add('dragging');
    ballPos.right = ballDrag.right - dx;
    ballPos.bottom = ballDrag.bottom - dy;
    applyBallPos();
  });
  const endBallDrag = (e) => {
    if (!ballDrag || (e && e.pointerId !== ballDrag.id)) return;
    ballDrag = null;
    ballEl.classList.remove('dragging'); saveState();
  };
  ballEl.addEventListener('pointerup', endBallDrag);
  ballEl.addEventListener('pointercancel', endBallDrag);
  ballEl.addEventListener('lostpointercapture', endBallDrag);
  ballEl.addEventListener('click', (e) => {
    if (e.detail === 0 || !ballWasDragged) setOpen(true);
  });

  /* ---------- Topbar Controls, Portrait Hover Menu, Back-to-Top, Hotkey ---------- */
  modeBtn.addEventListener('click', (e) => { e.stopPropagation(); modeController.cycle(); saveState(); });
  minBtn.addEventListener('click', (e) => { e.stopPropagation(); setMinimized(!minimized); });
  layoutBtn.addEventListener('click', (e) => { e.stopPropagation(); setLayout(layout === 'small' ? 'large' : 'small'); });
  closeBtn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(false); });
  menuToggle.addEventListener('click', () => setMenuOpen(!consoleEl.classList.contains('menu-open')));
  menuToggle.addEventListener('mouseenter', () => {
    if (consoleEl.classList.contains('portrait') && !minimized) setMenuOpen(true);
  });
  menuBackdrop.addEventListener('click', () => setMenuOpen(false, true));
  railEl.addEventListener('mouseenter', () => { openActivePath(false); syncNavSlider(); });
  railEl.addEventListener('mouseleave', () => {
    collapseBranches();
    if (consoleEl.classList.contains('portrait') && consoleEl.classList.contains('menu-open')) setMenuOpen(false);
  });
  consoleEl.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && consoleEl.classList.contains('menu-open')) {
      e.preventDefault();
      setMenuOpen(false, true);
    }
  });
  const stopIslandRestore = installIslandRestoreGesture({
    consoleEl,
    topbarEl,
    isMinimized: () => minimized,
    onRestore: (opts) => setMinimized(false, opts)
  });
  shadow.getElementById('brandBtn').addEventListener('click', () => {
    if (pages[0]) navigate(pages[0].id);
  });

  let scrollTimer;
  contentEl.addEventListener('scroll', () => {
    consoleEl.classList.add('content-scrolling');
    clearTimeout(scrollTimer);
    scrollTimer=setTimeout(()=>consoleEl.classList.remove('content-scrolling'),140);
    toTopEl.classList.toggle('visible', contentEl.scrollTop > 160&&!pageOverlays?.controls);
  }, { passive: true });
  toTopEl.addEventListener('click', () => {
    contentEl.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const onHotkey = (e) => {
    if (!resolvedHotkey) return;
    if (Boolean(e.altKey) !== resolvedHotkey.alt || Boolean(e.shiftKey) !== resolvedHotkey.shift ||
        Boolean(e.ctrlKey) !== resolvedHotkey.ctrl || Boolean(e.metaKey) !== resolvedHotkey.meta) return;
    const keyMatch = (resolvedHotkey.code && e.code === resolvedHotkey.code) ||
      (resolvedHotkey.key && e.key?.toLowerCase() === resolvedHotkey.key);
    if (keyMatch) {
      e.preventDefault();
      setOpen(!open);
    }
  };
  document.addEventListener('keydown', onHotkey);

  const onVisibility = () => {
    consoleEl.classList.toggle('aether-paused', document.hidden);
    islandAuraEl.classList.toggle('aether-paused', document.hidden);
    ballEl.classList.toggle('aether-paused', document.hidden);
    if (document.hidden) { clearDepthHandoff(contentEl); morphController.settle(); railRevealAnim?.cancel(); }
    syncAuraPosition();
  };
  document.addEventListener('visibilitychange', onVisibility);
  const onWinResize = () => { clearDepthHandoff(contentEl); applyBallPos(); applyGeometry(); };
  const hostObserver = restoreHost && typeof MutationObserver !== "undefined" ? new MutationObserver(()=>{if(!host.isConnected && container.isConnected)container.append(host);}) : null;
  hostObserver?.observe(container,{childList:true});
  window.visualViewport?.addEventListener("resize",onWinResize);
  window.addEventListener("pageshow",onWinResize);
  window.addEventListener('resize', onWinResize);

  const cleanupSprings = installSpringControls(shadow);
  const cleanupDetails = installDetailsMotion(shadow);
  const cleanupSelects = installDecoupledSelects(shadow);
  const cleanupAuraDialogs = installAuraDialogs(shadow, { getAnchor: () => consoleEl });
  const cleanupTextSelection = installSlowTextSelection(shadow);

  const api = {
    host,
    shadow,
    consoleEl,
    contentEl,
    setTheme,
    setAura,
    getTheme: () => getTheme(currentTheme),
    setMode,
    getMode: () => modeController.getMode(),
    getResolvedMode: () => modeController.getResolved(),
    setLayout,
    getLayout: () => layout,
    setThinking,
    setTaskState,
    setPageState,
    getTaskState:()=>({...taskState}),
    shortcutsEl:shadow.getElementById("shortcuts"),
    setMinimized,
    setOpen,
    navigate,
    setDepthDuration(value) { if ([480,720,960,1320].includes(value)) currentDepthDuration=value; },
    getDepthDuration: () => currentDepthDuration,
    getDiagnostics: () => ({open,minimized,thinking,layout,hidden:document.hidden,domNodes:shadow.querySelectorAll('*').length,activeAnimations:shadow.getAnimations?.().filter(a=>a.playState==='running').length ?? Array.from(shadow.querySelectorAll('*')).reduce((n,e)=>n+(e.getAnimations?.().filter(a=>a.playState==='running').length||0),0)}),
    toast,
    confirm,
    autoSave,
    destroy() {
      if (!aetherInstances.has(host)) return;
      autoSave.flushPending();
      pageOverlays?.destroy();pageOverlays=null;
      pageCleanup?.(); pageCleanup=null;
      stateWriter.safeFlush(); unbindAutoSave(); autoSave.destroy(); hostObserver?.disconnect();
      window.visualViewport?.removeEventListener("resize",onWinResize);window.removeEventListener("pageshow",onWinResize);
      clearTimeout(layoutTimer); clearTimeout(scrollTimer); clearCompleteTransition(); cancelAnimationFrame(auraFrame);
      clearDepthHandoff(contentEl); railRevealAnim?.cancel();
      setAuraVisible(false,true); toast.destroy(); confirm.destroy();
      morphController.cancel();
      shadow.querySelectorAll("*").forEach(el=>el.getAnimations?.().forEach(a=>a.cancel()));
      aetherInstances.delete(host);
      scrollbar.destroy();
      cleanupSprings();
      cleanupDetails();
      cleanupSelects.destroy?.();
      cleanupAuraDialogs();
      cleanupTextSelection();
      stopIslandRestore();
      cancelAnimationFrame(navFrame);
      for (const {animation} of branchAnimations.values()) { animation.onfinish=null; animation.cancel(); }
      branchAnimations.clear();
      modeController.destroy();
      document.removeEventListener('pointermove', onDocMove);
      document.removeEventListener('pointerup', onDocUp);
      document.removeEventListener('pointercancel', onDocUp);
      document.removeEventListener('keydown', onHotkey);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onWinResize);
      host.remove();
    }
  };

  aetherInstances.set(host,api);
  if(saved.minimized===true) applyMinimizedState(true);
  if(saved.open===false) applyOpenState(false);
  applyGeometry();
  const clearBooting = () => consoleEl.classList.remove('is-booting');
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(() => requestAnimationFrame(clearBooting));
  } else {
    clearBooting();
  }
  onVisibility();
  if (currentPageId) navigate(currentPageId);

  return api;
}
