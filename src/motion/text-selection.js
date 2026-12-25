/**
 * Aether UI · Smooth Horizontal Drag-to-Select for Overflowing Text Inputs
 *
 * Uses Canvas text measurement and Intl.Segmenter to bound horizontal selection
 * scroll speed (8–480 px/s) independent of display refresh rate.
 */
export function installSlowTextSelection(root) {
  if (!root || typeof root.addEventListener !== 'function' || typeof document === 'undefined') return () => {};
  const abort = new AbortController();
  const signal = abort.signal;
  let drag = null, frame = 0;
  const ctx = document.createElement('canvas').getContext?.('2d');
  if (!ctx) return () => {};

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    drag = null;
  }

  function nearest(positions, target) {
    let lo = 0, hi = positions.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (target > (positions[mid] + positions[mid + 1]) / 2) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }

  function update(time) {
    if (!drag) return;
    const { input, anchor, positions, offsets, left, right } = drag;
    if (!input.isConnected || input.value !== drag.value) { stop(); return; }
    const edge = drag.x > right ? drag.x - right : drag.x < left ? drag.x - left : 0;
    const elapsed = Math.min(32, Math.max(0, time - drag.time));
    drag.time = time;
    const limit = Math.max(0, input.scrollWidth - input.clientWidth);
    drag.scroll = Math.max(0, Math.min(limit, drag.scroll +
      (edge ? Math.sign(edge) * (8 + 472 * Math.pow(Math.min(1, Math.abs(edge) / 100), 1.6)) * elapsed / 1000 : 0)));
    const target = Math.max(0, Math.min(right - left, drag.x - left)) + drag.scroll;
    const end = offsets[nearest(positions, target)];
    if (input.selectionStart !== Math.min(anchor, end) || input.selectionEnd !== Math.max(anchor, end)) {
      input.setSelectionRange(Math.min(anchor, end), Math.max(anchor, end), end < anchor ? 'backward' : 'forward');
    }
    input.scrollLeft = drag.scroll;
    if (((edge > 0 && drag.scroll < limit) || (edge < 0 && drag.scroll > 0)) && !frame) {
      frame = requestAnimationFrame((t) => { frame = 0; update(t); });
    }
  }

  root.addEventListener('mousedown', (event) => {
    const input = event.target;
    if (event.button !== 0 || event.detail !== 1 || event.shiftKey || event.altKey ||
        event.metaKey || event.ctrlKey || !(input instanceof HTMLInputElement) ||
        !['text', 'search', 'url', 'tel'].includes(input.type) || input.disabled ||
        input.scrollWidth <= input.clientWidth + 1 || input.selectionStart === null) return;
    const css = getComputedStyle(input);
    if (css.direction !== 'ltr' || !['start', 'left'].includes(css.textAlign)) return;
    stop();
    const box = input.getBoundingClientRect();
    const left = box.left + input.clientLeft + (parseFloat(css.paddingLeft) || 0);
    const right = box.left + input.clientLeft + input.clientWidth - (parseFloat(css.paddingRight) || 0);
    if (right <= left) return;
    ctx.font = css.font || [css.fontStyle, css.fontWeight, css.fontSize, css.fontFamily].join(' ');
    if ('letterSpacing' in ctx) ctx.letterSpacing = css.letterSpacing === 'normal' ? '0px' : css.letterSpacing;
    const value = input.value;
    const offsets = [0];
    if (typeof Intl.Segmenter === 'function') {
      for (const part of new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value)) {
        offsets.push(part.index + part.segment.length);
      }
    } else {
      for (const char of value) offsets.push(offsets[offsets.length - 1] + char.length);
    }
    const positions = offsets.map((offset) => ctx.measureText(value.slice(0, offset)).width);
    const scroll = input.scrollLeft, x = event.clientX;
    const anchor = offsets[nearest(positions, Math.max(0, Math.min(right - left, x - left)) + scroll)];
    event.preventDefault();
    input.focus({ preventScroll: true });
    input.setSelectionRange(anchor, anchor);
    input.scrollLeft = scroll;
    drag = { input, value, anchor, positions, offsets, left, right, x, scroll, time: performance.now() };
  }, { capture: true, signal });

  window.addEventListener('mousemove', (event) => {
    if (!drag) return;
    if (!(event.buttons & 1)) { stop(); return; }
    if (frame) { cancelAnimationFrame(frame); frame = 0; }
    drag.x = event.clientX;
    update(performance.now());
  }, { capture: true, signal });

  window.addEventListener('mouseup', stop, { capture: true, signal });
  window.addEventListener('blur', stop, { signal });
  root.addEventListener('focusout', stop, { signal });

  return () => { stop(); abort.abort(); };
}
