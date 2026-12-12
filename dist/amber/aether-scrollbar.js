/*! Aether UI v2.1.0-alpha12 | theme: amber | MIT License | Author: Danny Liang */
const AetherScrollbar = (() => {
/**
 * Aether Overlay Scrollbar
 *
 * Floating draggable scrollbar thumb with track-click jump and wheel passthrough.
 */

function installOverlayScrollbar({ consoleEl, contentEl, trackEl, thumbEl, isVisible = () => true, thumbSelector = '.aether-scrollbar-thumb', dragClass = 'is-dragging' }) {
  if (!consoleEl || !contentEl || !trackEl || !thumbEl) {
    return { sync() {}, destroy() {} };
  }

  let metrics = null;
  let thumbTop = -1;
  let thumbHeight = -1;
  let drag = null;

  const setThumbOffset = (nextTop) => {
    const rounded = Math.round(nextTop * 10) / 10;
    if (thumbTop !== rounded) {
      thumbTop = rounded;
      thumbEl.style.transform = `translate3d(0, ${rounded}px, 0)`;
    }
  };

  const renderThumb = (scrollTop) => {
    if (!metrics || drag) return;
    const { maxScroll, maxThumbTop } = metrics;
    const clamped = Math.max(0, Math.min(maxScroll, scrollTop));
    setThumbOffset(maxScroll > 0 ? (clamped / maxScroll) * maxThumbTop : 0);
  };

  const hide = () => {
    metrics = null;
    if (!drag) {
      trackEl.hidden = true;
      consoleEl.classList.remove('has-content-scrollbar');
    }
  };

  const sync = () => {
    if (!isVisible()) { hide(); return; }
    const clientHeight = contentEl.clientHeight;
    const scrollHeight = contentEl.scrollHeight;
    const maxScroll = scrollHeight - clientHeight;
    if (clientHeight <= 0 || maxScroll <= 2) { hide(); return; }

    trackEl.hidden = false;
    consoleEl.classList.add('has-content-scrollbar');
    const trackHeight = trackEl.clientHeight || Math.max(0, clientHeight - 28);
    const nextThumbH = Math.min(trackHeight, Math.max(36, Math.round((clientHeight / scrollHeight) * trackHeight)));
    if (thumbHeight !== nextThumbH) {
      thumbHeight = nextThumbH;
      thumbEl.style.height = `${nextThumbH}px`;
    }
    metrics = {
      trackHeight,
      thumbHeight: nextThumbH,
      maxThumbTop: Math.max(0, trackHeight - nextThumbH),
      maxScroll
    };
    if (!drag) renderThumb(contentEl.scrollTop);
  };

  const onPointerDown = (e) => {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    sync();
    if (!metrics || metrics.maxScroll <= 0) return;
    const { thumbHeight: th, maxThumbTop, maxScroll } = metrics;
    const onThumb = e.target === thumbEl || Boolean(e.target.closest?.(thumbSelector));
    let startThumbTop = thumbTop >= 0 ? thumbTop : 0;
    if (!onThumb && maxThumbTop > 0) {
      const rect = trackEl.getBoundingClientRect();
      startThumbTop = Math.max(0, Math.min(maxThumbTop, e.clientY - rect.top - th / 2));
      contentEl.scrollTop = (startThumbTop / maxThumbTop) * maxScroll;
      setThumbOffset(startThumbTop);
    }
    drag = { id: e.pointerId, startY: e.clientY, startThumbTop, maxThumbTop };
    trackEl.classList.add('dragging');
    consoleEl.classList.add(dragClass);
    trackEl.setPointerCapture?.(e.pointerId);
    e.preventDefault();
    e.stopPropagation();
  };

  const onPointerMove = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const maxScroll = Math.max(0, contentEl.scrollHeight - contentEl.clientHeight);
    if (drag.maxThumbTop <= 0 || maxScroll <= 0) return;
    const nextTop = Math.max(0, Math.min(drag.maxThumbTop, drag.startThumbTop + e.clientY - drag.startY));
    contentEl.scrollTop = (nextTop / drag.maxThumbTop) * maxScroll;
    if (metrics) metrics.maxScroll = maxScroll;
    setThumbOffset(nextTop);
  };

  const finishDrag = (e) => {
    if (!drag || (e && e.pointerId !== undefined && drag.id !== e.pointerId)) return;
    const pid = drag.id;
    drag = null;
    trackEl.classList.remove('dragging');
    consoleEl.classList.remove(dragClass);
    if (trackEl.hasPointerCapture?.(pid)) trackEl.releasePointerCapture(pid);
  };

  const onWheel = (e) => {
    e.stopPropagation();
    if (!metrics) return;
    const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? contentEl.clientHeight : 1;
    contentEl.scrollTop += e.deltaY * scale;
  };

  const onScroll = () => renderThumb(contentEl.scrollTop);

  contentEl.addEventListener('scroll', onScroll, { passive: true });
  trackEl.addEventListener('pointerdown', onPointerDown);
  trackEl.addEventListener('pointermove', onPointerMove);
  trackEl.addEventListener('pointerup', finishDrag);
  trackEl.addEventListener('pointercancel', finishDrag);
  trackEl.addEventListener('lostpointercapture', finishDrag);
  trackEl.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('blur', finishDrag);

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(sync) : null;
  ro?.observe(contentEl);

  return {
    sync,
    render: (scrollTop) => renderThumb(scrollTop),
    hide,
    destroy() {
      ro?.disconnect();
      contentEl.removeEventListener('scroll', onScroll);
      trackEl.removeEventListener('pointerdown', onPointerDown);
      trackEl.removeEventListener('pointermove', onPointerMove);
      trackEl.removeEventListener('pointerup', finishDrag);
      trackEl.removeEventListener('pointercancel', finishDrag);
      trackEl.removeEventListener('lostpointercapture', finishDrag);
      trackEl.removeEventListener('wheel', onWheel);
      window.removeEventListener('blur', finishDrag);
    }
  };
}
return {installOverlayScrollbar};
})();
