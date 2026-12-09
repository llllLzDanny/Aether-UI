const activeReorderAnimations = new WeakMap();
export function animateReorder(container, mutateFn, { duration = 300, easing = "cubic-bezier(.22, 1, .36, 1)", swap = null } = {}) {
  if (!container || typeof mutateFn !== 'function') return;
  const reduced = (typeof document !== 'undefined' && document.hidden) || (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const children = [...container.children];
  const cancel = el => { const anim=activeReorderAnimations.get(el);if(anim){activeReorderAnimations.delete(el);anim.cancel();} };
  if (reduced) { children.forEach(cancel); mutateFn(); return; }
  const rects = children.map(el => el.getBoundingClientRect());
  const before = new Map(children.map((el, index) => [el, rects[index]]));
  children.forEach(cancel);
  mutateFn();
  const offsets = [...container.children].map((el, index) => {
    const prev = swap ? rects[index === swap[0] ? swap[1] : index === swap[1] ? swap[0] : index] : before.get(el);
    if (!prev || typeof el.animate !== 'function') return null;
    const next = el.getBoundingClientRect();
    const dx = prev.left - next.left;
    const dy = prev.top - next.top;
    return { el, dx, dy };
  });
  for (const offset of offsets) {
    if (!offset) continue;
    const { el, dx, dy } = offset;
    if (swap ? Math.hypot(dx, dy) < 1 : Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
    const animation=el.animate([
      { transform: `translate3d(${dx}px, ${dy}px, 0)` },
      { transform: 'translate3d(0, 0, 0)' }
    ], { duration, easing });
    if(typeof animation?.cancel==='function'){activeReorderAnimations.set(el,animation);const clear=()=>{if(activeReorderAnimations.get(el)===animation)activeReorderAnimations.delete(el);};animation.onfinish=clear;animation.oncancel=clear;}
  }
}

