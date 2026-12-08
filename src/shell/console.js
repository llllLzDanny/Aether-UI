/**
 * Aether UI · Standalone Userscript Console Shell
 *
 * Mounts an isolated Shadow DOM floating console with:
 * - Theme selection (`theme: 'iris' | 'amber' | custom`)
 * - Mode selection (`mode: 'light' | 'dark' | 'system'`)
 * - Hover-only zero-reflow icon rail & portrait drawer
 * - Dynamic Island minimize state + Gemini AI thinking aura
 * - 3D glossy floating ball
 * - Aether Spring tactile physics + Aether Depth page transitions
 */

import { getTheme, renderThemeCSS } from '../tokens/themes.js';
import { createModeController } from '../tokens/mode.js';
import { installSpringControls } from '../motion/spring.js';
import { animateDepthTransition } from '../motion/depth.js';
import { createWindowMorphController } from '../motion/island.js';
import { icon } from './icons.js';
import { createToastManager } from './toast.js';

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function createAetherConsole(options = {}) {
  const {
    id = 'aether-ui-host',
    theme: initialTheme = 'iris',
    mode: initialMode = 'light',
    brand = { eyebrow: 'Aether UI', name: 'Aether Console', version: '1.0.0', author: 'Danny Liang', icon: 'console' },
    statusText = 'Ready',
    ballLabel = 'Aether',
    width = 860,
    height = 580,
    pages = [],
    initialPage = pages[0]?.id || null,
    css = '',
    container = document.body,
    onThemeChange = null,
    onModeChange = null
  } = options;

  // Remove existing host with the same id if re-mounting
  document.getElementById(id)?.remove();

  const host = document.createElement('div');
  host.id = id;
  container.append(host);
  const shadow = host.attachShadow({ mode: 'open' });

  let currentTheme = getTheme(initialTheme).id;
  let currentPageId = initialPage;
  let minimized = false;
  let open = true;
  let thinking = false;
  let rect = {
    width: Math.min(width, Math.max(360, window.innerWidth - 48)),
    height: Math.min(height, Math.max(420, window.innerHeight - 64)),
    left: Math.max(24, Math.round((window.innerWidth - Math.min(width, window.innerWidth - 48)) / 2)),
    top: Math.max(24, Math.round((window.innerHeight - Math.min(height, window.innerHeight - 64)) / 2))
  };

  const ringGradId = `aetherRingGrad-${Math.random().toString(36).slice(2, 8)}`;

  shadow.innerHTML = `
    <style id="aetherBaseStyle">${css}</style>
    <style id="aetherCustomThemeStyle"></style>
    <div class="aether-island-aura" id="islandAura" hidden aria-hidden="true">
      <div class="aether-island-aura-halo"><div class="aether-island-aura-spinner"></div></div>
      <div class="aether-island-aura-glow"></div>
    </div>
    <div class="aether-console" id="console" data-aether-theme="${currentTheme}" data-theme="light">
      <button class="aether-menu-backdrop" id="menuBackdrop" type="button" aria-label="Close navigation"></button>
      <aside class="aether-rail" id="rail" aria-label="Navigation">
        <button class="aether-brand" id="brandBtn" type="button">
          <span class="aether-brand-mark">${icon(brand.icon || 'console')}</span>
          <span class="aether-brand-text">
            <span class="aether-brand-eyebrow">${brand.eyebrow || 'Aether UI'}</span>
            <span class="aether-brand-name">${brand.name || 'Aether Console'}</span>
          </span>
        </button>
        <nav class="aether-nav" id="nav"></nav>
        <div class="aether-rail-foot">
          <div class="aether-rail-status"><span class="aether-dot-live"></span><span id="railStatus">${statusText}</span></div>
          <div>${brand.author ? `Built by <b>${brand.author}</b> · ` : ''}v${brand.version || '1.0.0'}</div>
        </div>
      </aside>
      <header class="aether-topbar" id="topbar">
        <div class="aether-top-left">
          <button class="aether-menu-toggle" id="menuToggle" type="button" aria-label="Menu">${icon('menu')}</button>
          <span class="aether-pill" id="statusPill"><span class="aether-pill-dot"></span><span id="statusPillText">Idle</span></span>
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
          </div>
          <span class="aether-crumb" id="crumb">${brand.name || 'Overview'}</span>
          <span class="aether-subtitle" id="subtitle"></span>
        </div>
        <div class="aether-top-right">
          <div class="aether-top-controls">
            <button class="aether-win-btn" id="modeBtn" type="button" title="Cycle mode (light / dark / system)">${icon('sun')}</button>
            <button class="aether-win-btn" id="minBtn" type="button" title="Toggle Dynamic Island">${icon('minus')}</button>
            <button class="aether-win-btn close" id="closeBtn" type="button" title="Collapse to floating ball">${icon('close')}</button>
          </div>
        </div>
      </header>
      <div class="aether-stage-wrap">
        <main class="aether-content" id="content"></main>
      </div>
      <div class="aether-resize-se" id="resizeSe" title="Resize"></div>
    </div>
    <button class="aether-ball" id="ball" hidden type="button" data-aether-theme="${currentTheme}" data-theme="light" title="Open console">
      <span class="aether-ball-aura" aria-hidden="true"><span class="aether-ball-aura-spinner"></span></span>
      ${icon(brand.icon || 'spark')}
      <span class="aether-ball-label">${ballLabel}</span>
    </button>
    <div class="aether-toasts" id="toasts"></div>
  `;

  const consoleEl = shadow.getElementById('console');
  const customThemeStyle = shadow.getElementById('aetherCustomThemeStyle');
  const islandAuraEl = shadow.getElementById('islandAura');
  const navEl = shadow.getElementById('nav');
  const contentEl = shadow.getElementById('content');
  const topbarEl = shadow.getElementById('topbar');
  const crumbEl = shadow.getElementById('crumb');
  const subtitleEl = shadow.getElementById('subtitle');
  const statusPillEl = shadow.getElementById('statusPill');
  const statusPillTextEl = shadow.getElementById('statusPillText');
  const islandProgressEl = shadow.getElementById('islandProgress');
  const islandArcEl = shadow.getElementById('islandArc');
  const islandPctEl = shadow.getElementById('islandPct');
  const modeBtn = shadow.getElementById('modeBtn');
  const minBtn = shadow.getElementById('minBtn');
  const closeBtn = shadow.getElementById('closeBtn');
  const menuToggle = shadow.getElementById('menuToggle');
  const menuBackdrop = shadow.getElementById('menuBackdrop');
  const ballEl = shadow.getElementById('ball');
  const resizeSe = shadow.getElementById('resizeSe');
  const toast = createToastManager(shadow.getElementById('toasts'));

  const syncAuraPosition = () => {
    if (!open || !thinking || consoleEl.classList.contains('island-morphing')) {
      islandAuraEl.hidden = true;
      islandAuraEl.classList.remove('is-active');
      return;
    }
    const r = consoleEl.getBoundingClientRect();
    islandAuraEl.hidden = false;
    islandAuraEl.style.left = `${r.left}px`;
    islandAuraEl.style.top = `${r.top}px`;
    islandAuraEl.style.width = `${r.width}px`;
    islandAuraEl.style.height = `${r.height}px`;
    islandAuraEl.style.borderRadius = getComputedStyle(consoleEl).borderRadius;
    islandAuraEl.classList.add('is-active');
  };

  const applyGeometry = () => {
    if (minimized) {
      const islandW = Math.min(440, window.innerWidth - 24);
      const left = clamp(Math.round((window.innerWidth - islandW) / 2), 12, window.innerWidth - islandW - 12);
      consoleEl.style.left = `${left}px`;
      consoleEl.style.top = '16px';
      consoleEl.style.width = `${islandW}px`;
      consoleEl.style.height = '58px';
    } else {
      rect.width = clamp(rect.width, 360, window.innerWidth - 24);
      rect.height = clamp(rect.height, 360, window.innerHeight - 24);
      rect.left = clamp(rect.left, 12, Math.max(12, window.innerWidth - rect.width - 12));
      rect.top = clamp(rect.top, 12, Math.max(12, window.innerHeight - rect.height - 12));
      consoleEl.style.left = `${rect.left}px`;
      consoleEl.style.top = `${rect.top}px`;
      consoleEl.style.width = `${rect.width}px`;
      consoleEl.style.height = `${rect.height}px`;
      consoleEl.classList.toggle('portrait', rect.width < 560);
    }
    syncAuraPosition();
  };

  const syncModeIcon = (mode, resolved) => {
    const iconName = mode === 'system' ? 'monitor' : resolved === 'dark' ? 'moon' : 'sun';
    modeBtn.innerHTML = icon(iconName);
    modeBtn.title = `Mode: ${mode} (${resolved})`;
  };

  const applyResolvedAttributes = (themeId, resolvedMode) => {
    host.setAttribute('data-aether-theme', themeId);
    host.setAttribute('data-theme', resolvedMode);
    consoleEl.setAttribute('data-aether-theme', themeId);
    consoleEl.setAttribute('data-theme', resolvedMode);
    ballEl.setAttribute('data-aether-theme', themeId);
    ballEl.setAttribute('data-theme', resolvedMode);
    const themeObj = getTheme(themeId);
    if (themeId !== 'iris' && themeId !== 'amber') {
      customThemeStyle.textContent = renderThemeCSS(themeObj);
    } else {
      customThemeStyle.textContent = '';
    }
  };

  const modeController = createModeController(initialMode, ({ mode, resolved }) => {
    applyResolvedAttributes(currentTheme, resolved);
    syncModeIcon(mode, resolved);
    onModeChange?.({ mode, resolved });
  });

  applyResolvedAttributes(currentTheme, modeController.getResolved());
  syncModeIcon(modeController.getMode(), modeController.getResolved());

  const setTheme = (themeId) => {
    const resolvedTheme = getTheme(themeId);
    currentTheme = resolvedTheme.id;
    applyResolvedAttributes(currentTheme, modeController.getResolved());
    onThemeChange?.(resolvedTheme);
    return resolvedTheme;
  };

  const setMode = (nextMode) => modeController.setMode(nextMode);

  const setThinking = (active, { progress = null, label = null } = {}) => {
    thinking = Boolean(active);
    ballEl.classList.toggle('is-thinking', thinking);
    statusPillEl.hidden = thinking && progress !== null;
    islandProgressEl.hidden = !(thinking && progress !== null);
    if (label) statusPillTextEl.textContent = label;
    else statusPillTextEl.textContent = thinking ? 'AI Thinking…' : 'Idle';

    if (thinking && progress !== null) {
      const pct = clamp(Math.round(progress), 0, 100);
      const circumference = 69.115;
      islandArcEl.style.strokeDashoffset = String(circumference * (1 - pct / 100));
      islandPctEl.textContent = `${pct}%`;
      islandProgressEl.classList.toggle('indeterminate', progress < 0);
    }
    syncAuraPosition();
  };

  const applyMinimizedState = (next) => {
    minimized = Boolean(next);
    consoleEl.classList.toggle('minimized', minimized);
    consoleEl.classList.remove('menu-open');
  };

  const applyOpenState = (next) => {
    open = Boolean(next);
    consoleEl.classList.toggle('is-hidden', !open);
    ballEl.hidden = open;
    if (open) applyGeometry();
    else syncAuraPosition();
  };

  const morphController = createWindowMorphController({
    shadow,
    consoleEl,
    ballEl,
    islandAuraEl,
    getState: () => ({ minimized, open }),
    applyMinimizedState,
    applyOpenState,
    applyGeometry,
    syncAuraPosition
  });

  const setMinimized = (next, opts) => {
    morphController.animateMinimized(next, opts);
  };

  const setOpen = (next) => {
    morphController.animateWindowToBall(next);
  };

  const navigate = (pageId) => {
    const targetIndex = pages.findIndex((p) => p.id === pageId);
    if (targetIndex < 0) return;
    const prevIndex = pages.findIndex((p) => p.id === currentPageId);
    const page = pages[targetIndex];
    currentPageId = page.id;

    crumbEl.textContent = page.title || page.label || page.id;
    subtitleEl.textContent = page.subtitle || '';
    for (const btn of navEl.querySelectorAll('.aether-nav-item')) {
      btn.classList.toggle('active', btn.dataset.page === page.id);
    }
    consoleEl.classList.remove('menu-open');

    const stage = document.createElement('div');
    stage.className = 'aether-page-stage';
    if (typeof page.render === 'function') {
      const res = page.render(stage, api);
      if (typeof res === 'string') stage.innerHTML = res;
      else if (res instanceof Node) stage.append(res);
    } else if (typeof page.html === 'string') {
      stage.innerHTML = page.html;
    }

    const direction = prevIndex < 0 || targetIndex >= prevIndex ? 1 : -1;
    animateDepthTransition(contentEl, stage, { direction });
  };

  // Build navigation items
  pages.forEach((page) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'aether-nav-item';
    btn.dataset.page = page.id;
    btn.innerHTML = `${icon(page.icon || 'layers')}<span class="aether-nav-label">${page.label || page.title || page.id}</span>`;
    btn.addEventListener('click', () => navigate(page.id));
    navEl.append(btn);
  });

  // Topbar drag
  let dragState = null;
  topbarEl.addEventListener('pointerdown', (e) => {
    if (minimized || e.button !== 0 || e.target.closest('button')) return;
    dragState = { startX: e.clientX, startY: e.clientY, left: rect.left, top: rect.top };
    consoleEl.classList.add('is-dragging');
    topbarEl.setPointerCapture?.(e.pointerId);
  });
  topbarEl.addEventListener('pointermove', (e) => {
    if (!dragState) return;
    rect.left = dragState.left + (e.clientX - dragState.startX);
    rect.top = dragState.top + (e.clientY - dragState.startY);
    applyGeometry();
  });
  const endDrag = () => {
    if (!dragState) return;
    dragState = null;
    consoleEl.classList.remove('is-dragging');
  };
  topbarEl.addEventListener('pointerup', endDrag);
  topbarEl.addEventListener('pointercancel', endDrag);

  // SE Resize
  let resizeState = null;
  resizeSe.addEventListener('pointerdown', (e) => {
    if (minimized || e.button !== 0) return;
    e.preventDefault();
    resizeState = { startX: e.clientX, startY: e.clientY, width: rect.width, height: rect.height };
    consoleEl.classList.add('is-dragging');
    resizeSe.setPointerCapture?.(e.pointerId);
  });
  resizeSe.addEventListener('pointermove', (e) => {
    if (!resizeState) return;
    rect.width = resizeState.width + (e.clientX - resizeState.startX);
    rect.height = resizeState.height + (e.clientY - resizeState.startY);
    applyGeometry();
  });
  const endResize = () => {
    if (!resizeState) return;
    resizeState = null;
    consoleEl.classList.remove('is-dragging');
  };
  resizeSe.addEventListener('pointerup', endResize);
  resizeSe.addEventListener('pointercancel', endResize);

  // Window controls
  modeBtn.addEventListener('click', () => modeController.cycle());
  minBtn.addEventListener('click', () => setMinimized(!minimized));
  closeBtn.addEventListener('click', () => setOpen(false));
  ballEl.addEventListener('click', () => setOpen(true));
  menuToggle.addEventListener('click', () => consoleEl.classList.toggle('menu-open'));
  menuBackdrop.addEventListener('click', () => consoleEl.classList.remove('menu-open'));
  consoleEl.addEventListener('click', (e) => {
    if (minimized && !e.target.closest('button')) setMinimized(false, { pressFeedback: true });
  });
  shadow.getElementById('brandBtn').addEventListener('click', () => {
    if (pages[0]) navigate(pages[0].id);
  });

  // Pause decorative aura animations when tab is hidden
  const onVisibility = () => {
    consoleEl.classList.toggle('aether-paused', document.hidden);
    islandAuraEl.classList.toggle('aether-paused', document.hidden);
    ballEl.classList.toggle('aether-paused', document.hidden);
  };
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('resize', applyGeometry);

  const cleanupSprings = installSpringControls(shadow);

  const api = {
    host,
    shadow,
    consoleEl,
    contentEl,
    setTheme,
    getTheme: () => getTheme(currentTheme),
    setMode,
    getMode: () => modeController.getMode(),
    getResolvedMode: () => modeController.getResolved(),
    setThinking,
    setMinimized,
    setOpen,
    navigate,
    toast,
    destroy() {
      morphController.cancel();
      cleanupSprings();
      modeController.destroy();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', applyGeometry);
      host.remove();
    }
  };

  applyGeometry();
  if (currentPageId) navigate(currentPageId);

  return api;
}
