/*! Aether UI v2.1.0-alpha28 | theme: amber | MIT License | Author: Danny Liang */
const AetherNav = (() => {
/**
 * Aether UI · Rail navigation slider
 *
 * Slides a single pill between active nav rows, using layout coordinates so a
 * dragged/resized host window or its open effect cannot shift it.
 */
function createNavSlider({ navEl, getAnchor, isPaused = () => false }) {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let sliderMotion;
  let sliderTarget;
  let sliderAnchor;
  let sliderUntil = 0;

  const slider = document.createElement('span');
  slider.className = 'module-nav-slider';
  slider.hidden = true;
  slider.setAttribute('aria-hidden', 'true');
  navEl.prepend(slider);

  const rectOf = (el) => {
    if (!el?.offsetWidth || !el?.offsetHeight) return;
    let x = 0, y = 0, node = el;
    for (; node && node !== navEl; node = node.offsetParent) {
      x += node.offsetLeft;
      y += node.offsetTop;
    }
    if (node !== navEl) return;
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };
  const pose = () => {
    if (!sliderTarget || slider.hidden) return;
    if (!sliderMotion) return sliderTarget;
    const box = slider.getBoundingClientRect();
    const navBox = navEl.getBoundingClientRect();
    const sx = navBox.width / navEl.offsetWidth || 1;
    const sy = navBox.height / navEl.offsetHeight || 1;
    return {
      x: (box.left - navBox.left) / sx + navEl.scrollLeft - navEl.clientLeft,
      y: (box.top - navBox.top) / sy + navEl.scrollTop - navEl.clientTop,
      w: box.width / sx, h: box.height / sy
    };
  };
  const visibleAnchor = (row) => {
    let anchor = row;
    for (let group = row?.parentElement?.closest('details'); group && navEl.contains(group);
         group = group.parentElement?.closest('details')) {
      if (!group.open) anchor = group.querySelector(':scope > summary') || anchor;
    }
    return anchor;
  };
  const activeAnchor = () => getAnchor
    ? getAnchor()
    : navEl.querySelector('[data-tool][aria-current="page"]');

  const sync = () => {
    if (isPaused()) return;
    const anchor = visibleAnchor(activeAnchor());
    const target = rectOf(anchor);
    if (sliderAnchor !== anchor) {
      if (sliderAnchor && anchor && !slider.hidden) sliderUntil = Math.max(sliderUntil, performance.now() + 275);
      sliderAnchor = anchor;
    }
    if (!target) {
      navEl.classList.remove('module-nav');
      slider.hidden = true;
      sliderMotion?.cancel();
      sliderMotion = sliderTarget = undefined;
      return;
    }
    const from = pose();
    const same = sliderTarget && ['x', 'y', 'w', 'h'].every((key) => sliderTarget[key] === target[key]);
    if (same && !slider.hidden) return;
    sliderMotion?.cancel();
    sliderMotion = undefined;
    sliderTarget = target;
    slider.hidden = false;
    const move = (r) => `translate3d(${r.x}px,${r.y}px,0) scale(${r.w / target.w},${r.h / target.h})`;
    Object.assign(slider.style, { width: target.w + 'px', height: target.h + 'px', transform: move(target) });
    navEl.classList.add('module-nav');
    const remaining = sliderUntil - performance.now();
    if (from && remaining > 20 && !motionPreference.matches && slider.animate) {
      const effect = slider.animate([{ transform: move(from) }, { transform: move(target) }], {
        duration: remaining, easing: 'cubic-bezier(.22,.79,.20,1)'
      });
      sliderMotion = effect;
      effect.onfinish = () => { if (sliderMotion === effect) sliderMotion = undefined; };
    }
  };

  navEl.style.position = 'relative';
  const observer = new ResizeObserver(sync);
  observer.observe(navEl);
  navEl.querySelectorAll('details, summary, [data-tool]').forEach((row) => observer.observe(row));
  navEl.addEventListener('toggle', sync, true);
  sync();

  return {
    sync,
    expectMove(ms) { sliderUntil = performance.now() + (Number(ms) || 0); },
    cancel() { sliderMotion?.cancel(); sliderMotion = undefined; },
    destroy() { observer.disconnect(); slider.remove(); }
  };
}
return {createNavSlider};
})();
