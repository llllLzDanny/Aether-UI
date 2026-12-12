/*! Aether UI v2.1.0-alpha20 | theme: amber | MIT License | Author: Danny Liang */
const AetherResize = (() => {
/**
 * Aether UI · Window geometry
 *
 * Pure resize/placement math shared by the shell and by applications that keep
 * their own window chrome (e.g. Console during its migration). Keeping this
 * function pure makes the resize contract testable without a DOM.
 */

const AETHER_WINDOW_SIZES = Object.freeze({
  large: [1180, 800],
  medium: [780, 720],
  small: [460, 760]
});

/**
 * Compute the next window box.
 *
 * @param {object} input
 * @param {'large'|'medium'|'small'} [input.layout]
 * @param {Record<string, number>} [input.layoutHeights]
 * @param {number|null} [input.left]
 * @param {number|null} [input.top]
 * @param {number|null} [input.previewWidth] live resize preview width
 * @param {number|null} [input.settledWidth] last committed resize width
 * @param {object|null} [input.resize] active drag state: edge/axis/left/right/top/bottom/centered/centerX
 * @param {{width:number,height:number}} input.viewport
 */
function computeResizeGeometry({
  layout = 'large',
  layoutHeights = {},
  left = null,
  top = null,
  previewWidth = null,
  settledWidth = null,
  resize = null,
  viewport
} = {}) {
  const vw = viewport.width;
  const vh = viewport.height;
  const [width, defaultHeight] = AETHER_WINDOW_SIZES[layout] || AETHER_WINDOW_SIZES.large;
  const height = Number(layoutHeights?.[layout]) || defaultHeight;

  let nextWidth = Math.min(previewWidth ?? settledWidth ?? width, Math.max(280, vw - 16));
  let nextHeight = Math.min(height, Math.max(160, vh - 16));
  let nextLeft = left;
  let nextTop = top;

  if (resize) {
    const maxHeight = Math.max(1, resize.edge.includes('top') ? resize.bottom - 8 : vh - resize.top - 8);
    if (resize.centered && resize.axis !== 'height') {
      const maxWidth = Math.max(1, Math.min(resize.centerX - 8, vw - resize.centerX - 8) * 2);
      nextWidth = Math.min(nextWidth, maxWidth);
      nextLeft = Math.round(resize.centerX - nextWidth / 2);
    } else {
      const maxWidth = Math.max(1, resize.edge.includes('left') ? resize.right - 8 : vw - resize.left - 8);
      nextWidth = Math.min(nextWidth, maxWidth);
      nextLeft = resize.edge.includes('left') ? resize.right - nextWidth : resize.left;
    }
    nextHeight = Math.min(nextHeight, maxHeight);
    nextTop = resize.edge.includes('top') ? resize.bottom - nextHeight : resize.top;
  }

  if (nextLeft == null) nextLeft = Math.round(Math.max(16, (vw - nextWidth) / 2));
  if (nextTop == null) nextTop = Math.round(Math.max(16, (vh - nextHeight) / 2 - 8));
  nextLeft = Math.min(Math.max(-nextWidth + 160, nextLeft), vw - 160);
  nextTop = Math.min(Math.max(0, nextTop), Math.max(8, vh - nextHeight - 8));

  return { width: nextWidth, height: nextHeight, left: nextLeft, top: nextTop };
}

/**
 * Clamp a dragged window position so at least 160px of the window stays visible
 * horizontally and the titlebar never leaves the viewport.
 */
function computeDragPosition({ left, top, width, viewport }) {
  const vw = viewport.width;
  const vh = viewport.height;
  return {
    left: Math.min(Math.max(-width + 160, left), vw - 120),
    top: Math.min(Math.max(0, top), vh - 64)
  };
}

/**
 * Keyframes for the window <-> floating-ball flight.
 * Pure math from the two rects, so hosts can reuse the exact Console motion.
 */
function computeBallTransitionFrames({ frame, ball, minimized = false, borderRadius = '24px' }) {
  const x = ball.left + ball.width / 2 - (frame.left + frame.width / 2);
  const y = ball.top + ball.height / 2 - (frame.top + frame.height / 2);
  const scale = ball.width / Math.max(frame.width, frame.height);
  const base = minimized ? 'translateX(-50%) ' : '';
  return [
    { transformOrigin: 'center', transform: `${base}translate(0, 0) scale(1)`, borderRadius, opacity: 1 },
    { transformOrigin: 'center', transform: `${base}translate(${x}px, ${y}px) scale(${scale})`, borderRadius: '50%', opacity: 0 }
  ];
}

const RESIZE_LAYOUT_THRESHOLDS = Object.freeze({
  largeToMedium: 930,
  mediumToSmall: 550,
  smallToMedium: 650,
  mediumToLarge: 1030
});

/** Hysteresis-based layout tier for a live resize width. */
function resolveResizeLayout(layout, width, thresholds = RESIZE_LAYOUT_THRESHOLDS) {
  let next = layout;
  if (next === 'large' && width < thresholds.largeToMedium) next = 'medium';
  if (next === 'medium' && width < thresholds.mediumToSmall) next = 'small';
  if (next === 'small' && width > thresholds.smallToMedium) next = 'medium';
  if (next === 'medium' && width > thresholds.mediumToLarge) next = 'large';
  return next;
}

/** Maximum width a resize may reach without losing the anchored edge. */
function computeResizeMaxWidth({ centered, edgeLeft, bounds }) {
  const { left, right, centerX, viewportWidth } = bounds;
  return centered
    ? Math.max(1, Math.min(centerX - 8, viewportWidth - centerX - 8) * 2)
    : Math.max(1, edgeLeft ? right - 8 : viewportWidth - left - 8);
}

/** Maximum height a resize may reach without losing the anchored edge. */
function computeResizeMaxHeight({ edgeTop, top, bottom, viewportHeight }) {
  return Math.max(1, edgeTop ? bottom - 8 : viewportHeight - top - 8);
}

/** Aura rectangle/radius/size for the window (or minimized island). */
function computeWindowAuraGeometry(rect, { minimized = false, portrait = false, spread = 16, scale = 1 } = {}) {
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
    borderRadius: minimized ? 27 : portrait ? 24 : 32,
    size: Math.ceil(Math.hypot(rect.width + spread, rect.height + spread) * scale)
  };
}

/** Whether the running aura should be visible for the given host state. */
function isWindowAuraVisible(state = {}) {
  return Boolean(
    !state.documentHidden && state.open && !state.closing &&
    state.working && !state.morphing && !state.hidden
  );
}
/**
 * Aether UI · Window resize controller
 *
 * Owns the eight resize handles, the live width/height preview, layout tier
 * hysteresis and the double-click edge shortcuts. Host state stays in the
 * objects/callbacks passed in, so Console keeps its own uiState and effects.
 */

function installWindowResize({
  consoleEl,
  shadow,
  handles,
  state,
  width,
  getMinimized = () => false,
  isCentered,
  setMenuOpen = () => {},
  applyGeometry = () => {},
  ensureGeometry = () => {},
  syncToTop = () => {},
  scheduleDockSync = () => {},
  saveUI = () => {},
  pulseTransition = () => {},
  trackDockGeometry = () => {}
}) {
  let session = null;

  const begin = (event, handle, edge, axis) => {
    if (event.button !== 0 || getMinimized() || session) return;
    const rect = consoleEl.getBoundingClientRect();
    pulseTransition({ cancelOnly: true });
    consoleEl.classList.remove('layout-transition');
    consoleEl.classList.add('resizing');
    setMenuOpen(false);
    consoleEl.dataset.resizeAxis = axis;
    consoleEl.style.setProperty('--resize-cursor', axis === 'width' ? 'ew-resize' : axis === 'height' ? 'ns-resize' : (edge === 'top-right' || edge === 'bottom-left' ? 'nesw-resize' : 'nwse-resize'));
    const centered = isCentered(rect);
    session = {
      x: event.clientX, y: event.clientY, w: rect.width, h: rect.height,
      left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom,
      centered, centerX: rect.left + rect.width / 2,
      edge, axis, handle, pointerId: event.pointerId
    };
    width.settled = null;
    width.preview = rect.width;
    width.resize = session;
    state.layoutHeights ||= {};
    state.layoutHeights[state.layout] = rect.height;
    applyGeometry();
    handle.setPointerCapture(event.pointerId);
    event.preventDefault();
    event.stopPropagation();
  };

  const onMove = (event) => {
    if (!session || event.pointerId !== session.pointerId) return;
    const current = session;
    if (current.axis !== 'height') {
      const maxWidth = computeResizeMaxWidth({
        centered: current.centered,
        edgeLeft: current.edge.includes('left'),
        bounds: { left: current.left, right: current.right, centerX: current.centerX, viewportWidth: window.innerWidth }
      });
      const delta = (event.clientX - current.x) * (current.edge.includes('left') ? -1 : 1);
      width.preview = Math.min(maxWidth, Math.max(Math.min(360, maxWidth), current.w + (current.centered ? delta * 2 : delta)));
      state.layout = resolveResizeLayout(state.layout, width.preview);
    }
    const maxHeight = computeResizeMaxHeight({
      edgeTop: current.edge.includes('top'),
      top: current.top,
      bottom: current.bottom,
      viewportHeight: window.innerHeight
    });
    const deltaY = current.axis === 'width' ? 0 : (event.clientY - current.y) * (current.edge.includes('top') ? -1 : 1);
    state.layoutHeights[state.layout] = Math.min(maxHeight, Math.max(Math.min(300, maxHeight), current.h + deltaY));
    applyGeometry();
  };

  const end = (event) => {
    if (!session || (event && event.pointerId !== session.pointerId)) return;
    const current = session;
    if (current.axis !== 'height') width.preview = null;
    ensureGeometry();
    width.settled = state.width;
    width.resize = null;
    session = null;
    consoleEl.classList.remove('resizing');
    pulseTransition({ deleteAxisAtEnd: true });
    applyGeometry();
    width.preview = null;
    if (current.handle.hasPointerCapture(current.pointerId)) current.handle.releasePointerCapture(current.pointerId);
    saveUI();
  };

  const onHandleDoubleClick = (event, edge, axis) => {
    if (event.button !== 0 || getMinimized()) return;
    event.preventDefault();
    event.stopPropagation();
    const rect = consoleEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const centered = isCentered(rect);
    const centerX = rect.left + rect.width / 2;
    width.settled = null;
    pulseTransition({ deleteAxisNow: true });
    setMenuOpen(false);
    if (axis !== 'height') {
      state.layout = state.layout === 'large' ? 'small' : 'large';
      ensureGeometry();
      if (centered) state.left = Math.round(centerX - state.width / 2);
      else if (edge.includes('left')) state.left = Math.round(rect.right - state.width);
      else state.left = Math.round(rect.left);
      state.left = Math.max(8, Math.min(state.left, vw - state.width - 8));
    }
    if (axis !== 'width') {
      const maxH = Math.min(800, Math.max(300, vh - 16));
      const minH = Math.min(540, maxH);
      const targetH = rect.height >= maxH - 12 ? minH : maxH;
      state.layoutHeights ||= {};
      state.layoutHeights[state.layout] = targetH;
      ensureGeometry();
      state.top = edge.includes('top') ? Math.round(rect.bottom - state.height) : Math.round(rect.top);
      state.top = Math.max(8, Math.min(state.top, vh - state.height - 8));
    }
    applyGeometry();
    syncToTop();
    scheduleDockSync();
  };

  for (const [handle, edge, axis] of handles) {
    handle.addEventListener('pointerdown', (event) => begin(event, handle, edge, axis));
    handle.addEventListener('lostpointercapture', end);
    handle.addEventListener('dblclick', (event) => onHandleDoubleClick(event, edge, axis));
  }
  document.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', end);
  consoleEl.addEventListener('transitionend', scheduleDockSync);

  return {
    destroy() {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', end);
      document.removeEventListener('pointercancel', end);
      consoleEl.removeEventListener('transitionend', scheduleDockSync);
      for (const [handle] of handles) {
        handle.removeEventListener('lostpointercapture', end);
      }
    }
  };
}
return {installWindowResize, resolveResizeLayout, computeResizeMaxWidth, computeResizeMaxHeight};
})();
