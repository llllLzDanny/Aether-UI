/**
 * Aether UI · Window resize controller
 *
 * Owns the eight resize handles, the live width/height preview, layout tier
 * hysteresis and the double-click edge shortcuts. Host state stays in the
 * objects/callbacks passed in, so Console keeps its own uiState and effects.
 */
import {
  resolveResizeLayout,
  computeResizeMaxWidth,
  computeResizeMaxHeight
} from './geometry.js';

export function installWindowResize({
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
