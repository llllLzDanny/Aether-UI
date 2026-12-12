/**
 * Aether UI · Window drag controller
 *
 * Moves a host window by its titlebar, clamped by computeDragPosition.
 * Hosts keep their own state/geometry side effects through callbacks.
 */
import { computeDragPosition } from './geometry.js';

export function installWindowDrag({ consoleEl, handleEl, getState = () => ({}), onMove, onEnd }) {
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
