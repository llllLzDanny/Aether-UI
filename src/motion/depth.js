/**
 * Aether Depth · Dual-Axis Spatial Depth Page Transitions
 *
 * - Horizontal (`axis: 'x'`, default): global module paging; travel is 28% of stage width clamped to [72px, 260px].
 * - Vertical (`axis: 'y'`): in-module mode switch (e.g. batch <-> single); travel is 24% of stage height clamped to [64px, 220px].
 * Entrance scales from 0.68 -> 1.0, exit recedes to 0.59 with 47% exit duration, clipped strictly inside the rounded stage.
 */

export const DEPTH_TURN_SPEEDS = Object.freeze({
  fast: 480,
  standard: 720,
  relaxed: 960,
  slow: 1320
});

export function computeDepthTravel(viewportWidth = 720) {
  return Math.round(Math.min(260, Math.max(72, viewportWidth * 0.28)));
}

export function computeDepthTravelY(viewportHeight = 640) {
  return Math.round(Math.min(220, Math.max(64, viewportHeight * 0.24)));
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
  stageEl.classList?.remove('aether-depth-motion', 'module-depth-motion');
  stageEl.closest?.(".aether-console, .console")?.classList.remove("aether-page-exchanging", "module-exchanging");
}

export function animateDepthTransition(stageEl, nextNode, { direction = 1, duration = 480, axis = 'x' } = {}) {
  if (!stageEl) return;
  const existingHandoff = activeHandoffs.get(stageEl);
  const prevAnimated = existingHandoff?.page;
  const pose = prevAnimated && prevAnimated.isConnected ? getComputedStyle(prevAnimated) : null;
  const startTransform = pose?.transform && pose.transform !== 'none' ? pose.transform : 'translate3d(0, 0, 0) scale(1)';
  const startOpacity = pose ? Number(pose.opacity) : 1;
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

  const stageW = stageEl.clientWidth || 640;
  const stageH = stageEl.clientHeight || 520;
  const easing = 'cubic-bezier(.24, .10, .30, 1)';
  const exitEasing = 'cubic-bezier(.22,.61,.36,1)';
  const origin = `50% ${Math.round(stageH / 2)}px`;
  let arrival, exit;
  if (axis === 'y') {
    const travelY = computeDepthTravelY(stageH);
    const enterY = direction >= 0 ? travelY : -travelY;
    arrival = `translate3d(0, ${enterY}px, 0) scale(0.68)`;
    exit = `translate3d(0, ${-enterY * 0.85}px, 0) scale(0.59)`;
  } else {
    const travelX = computeDepthTravel(stageW);
    const enterX = direction >= 0 ? travelX : -travelX;
    arrival = `translate3d(${enterX}px, 0, 0) scale(0.68)`;
    exit = `translate3d(${-enterX * 0.85}px, 0, 0) scale(0.59)`;
  }

  // When stageEl is mounted in a container (e.g. .aether-stage-wrap), move the outgoing page
  // into a sibling clip layer and animate inner page layers so motion never spills outside the rounded stage.
  if (stageEl.parentElement && typeof stageEl.before === 'function') {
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
      width: `${stageW}px`,
      height: `${stageH}px`
    });
    Object.assign(body.style, {
      left: `${px('paddingLeft') - stageEl.scrollLeft}px`,
      top: `${px('paddingTop') - stageEl.scrollTop}px`,
      width: `${Math.max(0, stageW - px('paddingLeft') - px('paddingRight'))}px`
    });
    body.append(previous);
    clip.append(body);
    stageEl.before(clip);
    stageEl.replaceChildren(nextNode);

    stageEl.classList.add('aether-depth-motion', 'module-depth-motion');
    stageEl.closest?.('.aether-console, .console')?.classList.add('aether-page-exchanging', 'module-exchanging');
    const leave = body.animate([
      { transform: startTransform, opacity: startOpacity, transformOrigin: origin },
      { transform: exit, opacity: 0, transformOrigin: origin }
    ], { duration: Math.round(duration * 0.47), easing: exitEasing, fill: 'both' });

    const enter = nextNode.animate([
      { transform: arrival, opacity: 0.9, transformOrigin: origin },
      { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1, transformOrigin: origin }
    ], { duration, easing, fill: 'both' });

    const handoff = { page: nextNode, clip, enter, leave };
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
    { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1, transformOrigin: origin },
    { transform: exit, opacity: 0, transformOrigin: origin }
  ], { duration: Math.round(duration * 0.47), easing: exitEasing, fill: 'forwards' });

  activeExitAnims.set(previous, exitAnim);
  const cleanup = () => {
    activeExitAnims.delete(previous);
    previous.remove();
  };
  exitAnim.finished.then(cleanup, cleanup);

  nextNode.animate([
    { transform: arrival, opacity: 0.9, transformOrigin: origin },
    { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1, transformOrigin: origin }
  ], { duration, easing });
}
