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
const activeHandoffs = new WeakMap();

export function clearDepthHandoff(stageEl) {
  const handoff = activeHandoffs.get(stageEl);
  if (!handoff) return;
  activeHandoffs.delete(stageEl);
  handoff.enter.onfinish = handoff.enter.oncancel = null;
  handoff.enter.cancel();
  if (handoff.leave) {
    handoff.leave.onfinish = null;
    handoff.leave.cancel();
  }
  handoff.clip?.remove();
  stageEl.closest?.(".aether-console")?.classList.remove("module-exchanging");
}

export function animateDepthTransition(stageEl, nextNode, { direction = 1, duration = 480 } = {}) {
  if (!stageEl) return;
  const ongoing = activeHandoffs.has(stageEl);
  const pose = ongoing ? getComputedStyle(stageEl) : null;
  const startTransform = pose?.transform || "none", startOpacity = pose?.opacity || 1;
  clearDepthHandoff(stageEl);

  const reduced = typeof window !== 'undefined' &&
    (document.hidden || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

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
  const exitX = -enterX * 0.85;
  const exitEasing = "cubic-bezier(.22,.61,.36,1)";

  // When stageEl is mounted in a container (e.g. .aether-stage-wrap), move the outgoing page
  // into a sibling clip layer so stageEl itself only ever holds a single active page node.
  if (stageEl.parentElement && typeof stageEl.before === 'function' && typeof stageEl.animate === 'function') {
    const css = getComputedStyle(stageEl);
    const px = (k) => parseFloat(css[k]) || 0;
    const clip = document.createElement('div');
    const body = document.createElement('div');
    clip.className = 'aether-handoff-clip';
    body.className = 'aether-handoff-body';
    clip.inert = true;
    clip.setAttribute('aria-hidden', 'true');
    Object.assign(clip.style, {
      left: `${stageEl.offsetLeft}px`,
      top: `${stageEl.offsetTop}px`,
      width: `${stageEl.clientWidth}px`,
      height: `${stageEl.clientHeight}px`
    });
    Object.assign(body.style, {
      left: `${px('paddingLeft') - stageEl.scrollLeft}px`,
      top: `${px('paddingTop') - stageEl.scrollTop}px`,
      width: `${Math.max(0, stageEl.clientWidth - px('paddingLeft') - px('paddingRight'))}px`
    });
    body.append(previous);
    clip.append(body);
    stageEl.before(clip);
    stageEl.replaceChildren(nextNode);

    stageEl.closest?.('.aether-console')?.classList.add('module-exchanging');
    const leave = clip.animate([
      { transform: startTransform, opacity: startOpacity, transformOrigin: '50% 50%' },
      { transform: `translate3d(${exitX}px, 0, 0) scale(0.59)`, opacity: 0, transformOrigin: '50% 50%' }
    ], { duration: Math.round(duration * 0.47), easing:exitEasing, fill: 'both' });

    const enter = stageEl.animate([
      { transform: `translate3d(${enterX}px, 0, 0) scale(0.68)`, opacity: 0.9, transformOrigin: '50% 50%' },
      { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1, transformOrigin: '50% 50%' }
    ], { duration, easing, fill: 'both' });

    const handoff = { clip, enter, leave };
    activeHandoffs.set(stageEl, handoff);
    leave.onfinish = () => {
      if (activeHandoffs.get(stageEl) !== handoff) return;
      clip.remove();
      leave.cancel();
      handoff.clip = handoff.leave = null;
    };
    enter.onfinish = enter.oncancel = () => {
      if (activeHandoffs.get(stageEl) === handoff) clearDepthHandoff(stageEl);
    };
    return;
  }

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
  ], { duration: Math.round(duration * 0.47), easing:exitEasing, fill: 'forwards' });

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
