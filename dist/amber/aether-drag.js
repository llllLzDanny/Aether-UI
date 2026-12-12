/*! Aether UI v2.1.0-alpha28 | theme: amber | MIT License | Author: Danny Liang */
const AetherDrag = (() => {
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
 * Aether UI · Window drag controller
 *
 * Moves a host window by its titlebar, clamped by computeDragPosition.
 * Hosts keep their own state/geometry side effects through callbacks.
 */

function installWindowDrag({ consoleEl, handleEl, getState = () => ({}), onMove, onEnd }) {
  let drag = null;

  const down = (event) => {
    if (event.button !== 0 || getState().minimized) return;
    if (event.target.closest('button')) return;
    const rect = consoleEl.getBoundingClientRect();
    drag = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    consoleEl.classList.add('dragging');
    event.preventDefault();
  };

  const move = (event) => {
    if (!drag) return;
    const { left, top } = computeDragPosition({
      left: event.clientX - drag.x,
      top: event.clientY - drag.y,
      width: consoleEl.offsetWidth,
      viewport: { width: window.innerWidth, height: window.innerHeight }
    });
    consoleEl.style.left = left + 'px';
    consoleEl.style.top = top + 'px';
    onMove?.({ left, top });
  };

  const up = () => {
    if (!drag) return;
    drag = null;
    consoleEl.classList.remove('dragging');
    onEnd?.();
  };

  handleEl.addEventListener('pointerdown', down);
  document.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('pointerup', up);

  return {
    destroy() {
      handleEl.removeEventListener('pointerdown', down);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
    }
  };
}
return {installWindowDrag, computeDragPosition};
})();
