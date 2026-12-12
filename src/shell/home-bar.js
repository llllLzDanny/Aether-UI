/**
 * Aether UI · Bottom home-bar gesture (iOS style)
 *
 * Tap collapses, dragging follows the finger but never above the content
 * stage's bottom edge; reaching that edge collapses immediately.
 */
export function installHomeBarGesture({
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
export function createLayoutCycler({ getLayout, setLayout, order = ['small', 'medium', 'large'] }) {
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
export function installTitleLayoutCycle({ element, cycler, shouldIgnore = () => false }) {
  const onDoubleClick = (event) => {
    if (event.button !== 0 || event.target.closest?.('button') || shouldIgnore()) return;
    event.preventDefault();
    cycler.next();
  };
  element.addEventListener('dblclick', onDoubleClick);
  return { destroy() { element.removeEventListener('dblclick', onDoubleClick); } };
}
