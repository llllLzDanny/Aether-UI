/**
 * Aether Depth · Horizontal Spatial Depth Page Transitions
 *
 * Subsequent navigation enters from the right, previous enters from the left.
 * Travel distance is 28% of stage width clamped to [72px, 260px].
 * Entrance scales from 0.68 -> 1.0, exit recedes to 0.59 with 47% exit duration.
 */

export function computeDepthTravel(viewportWidth = 720) {
  return Math.round(Math.min(260, Math.max(72, viewportWidth * 0.28)));
}

const activeExitAnims = new WeakMap();

export function animateDepthTransition(stageEl, nextNode, { direction = 1, duration = 480 } = {}) {
  if (!stageEl) return;
  const reduced = typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // Clean up any stale exiting overlays BEFORE picking the active previous page
  for (const stale of [...stageEl.querySelectorAll('[data-aether-exiting]')]) {
    activeExitAnims.get(stale)?.cancel();
    activeExitAnims.delete(stale);
    stale.remove();
  }

  const previous = stageEl.lastElementChild;
  for (const child of [...stageEl.children]) {
    if (child !== previous) child.remove();
  }

  if (reduced || !previous || typeof nextNode.animate !== 'function') {
    stageEl.replaceChildren(nextNode);
    return;
  }

  const travel = computeDepthTravel(stageEl.clientWidth || 640);
  const easing = 'cubic-bezier(.24, .10, .30, 1)';
  const enterX = direction >= 0 ? travel : -travel;
  const exitX = -enterX * 0.6;

  previous.setAttribute('data-aether-exiting', 'true');
  previous.setAttribute('aria-hidden', 'true');
  previous.inert = true;
  previous.style.position = 'absolute';
  previous.style.inset = '0';
  previous.style.padding = 'inherit';
  previous.style.pointerEvents = 'none';

  stageEl.append(nextNode);

  const exitAnim = previous.animate([
    { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
    { transform: `translate3d(${exitX}px, 0, 0) scale(0.59)`, opacity: 0 }
  ], { duration: Math.round(duration * 0.47), easing, fill: 'forwards' });

  activeExitAnims.set(previous, exitAnim);
  const cleanup = () => {
    activeExitAnims.delete(previous);
    previous.remove();
  };
  exitAnim.finished.then(cleanup, cleanup);

  nextNode.animate([
    { transform: `translate3d(${enterX}px, 0, 0) scale(0.68)`, opacity: 0 },
    { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 }
  ], { duration, easing });
}
