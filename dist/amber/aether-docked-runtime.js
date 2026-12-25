/*! Aether UI v2.3.1 | theme: amber | MIT License | Author: Danny Liang */


// --- src/motion/spring.js ---
/**
 * Aether Spring · Damped Harmonic Motion Engine
 *
 * Pre-samples damped harmonic oscillator curves into WAAPI keyframes once,
 * guaranteeing 60-120fps tactile feedback with zero per-frame layout reads.
 */

const islandSpringCache = new Map();

function sampleIslandSpring(stiffness = 340, damping = 24, steps = 22) {
  const key = `${stiffness}/${damping}/${steps}`;
  if (islandSpringCache.has(key)) return islandSpringCache.get(key);
  const wn = Math.sqrt(stiffness);
  const zeta = damping / (2 * wn);
  const wd = wn * Math.sqrt(Math.max(0.01, 1 - zeta * zeta));
  const durationSec = Math.min(0.52, Math.max(0.32, Math.log(80) / (zeta * wn)));
  const values = [];
  for (let i = 0; i <= steps; i++) {
    const t = (durationSec * i) / steps;
    const progress = 1 - Math.exp(-zeta * wn * t) *
      (Math.cos(wd * t) + ((zeta * wn) / wd) * Math.sin(wd * t));
    values.push(i === steps ? 1 : progress);
  }
  const sample = Object.freeze({ values: Object.freeze(values), duration: Math.round(durationSec * 1000) });
  islandSpringCache.set(key, sample);
  return sample;
}

function sampleSpringFrames(stiffness, damping, from, to) {
  const decay = damping / 2;
  const frequency = Math.sqrt(Math.max(0.01, stiffness - decay ** 2));
  const duration = Math.ceil((Math.log(100) / decay) * 1000);
  const steps = Math.max(8, Math.ceil(duration / 16));
  const frames = Array.from({ length: steps + 1 }, (_, index) => {
    const t = (duration * index) / steps / 1000;
    const displacement = Math.exp(-decay * t) *
      (Math.cos(frequency * t) + (decay / frequency) * Math.sin(frequency * t));
    return to + (from - to) * displacement;
  });
  frames[steps] = to;
  return { frames, duration };
}

const AETHER_SPRING_PRESETS = Object.freeze({
  button: Object.freeze({ stiffness: 260, damping: 12, from: 0.94, to: 1 }),
  soft: Object.freeze({ stiffness: 240, damping: 15, from: 0.975, to: 1 }),
  subtle: Object.freeze({ stiffness: 240, damping: 16, from: 0.985, to: 1 }),
  switchKnob: Object.freeze({ stiffness: 200, damping: 14, from: 1.35, to: 1 })
});

const checkboxUncheckTimers = new WeakMap();

function triggerCheckboxUncheck(input, {
  mark = null,
  attribute = 'data-aether-checkbox-uncheck',
  duration = 300
} = {}) {
  if (!input || typeof window === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const target = mark || input.closest?.('.aether-check')?.querySelector('.aether-check-mark') || input;
  clearTimeout(checkboxUncheckTimers.get(target));
  target.removeAttribute(attribute);
  void target.offsetWidth;
  target.setAttribute(attribute, '');
  checkboxUncheckTimers.set(target, setTimeout(() => target.removeAttribute(attribute), duration));
}

function installSpringControls(root, {
  attribute = 'data-aether-pressed',
  selector = 'button:not(:disabled):not(.aether-menu-backdrop):not(.aether-home-bar), .aether-btn:not(:disabled), .aether-win-btn:not(:disabled), .aether-nav-item:not(:disabled), .aether-brand:not(:disabled), .aether-to-top:not(:disabled), .aether-select:not(:disabled), .aether-select-trigger:not(:disabled), .aether-select-option:not(:disabled), .aether-calendar-trigger:not(:disabled), .aether-clock-trigger:not(:disabled), .aether-details > summary, .aether-dropzone',
  radioSelector = '',
  pressTarget = (el) => el,
  tierFor = null,
  attributeValue = null,
  scaleFrame = (scale) => String(scale),
  switchSelector = '.aether-switch input[type="checkbox"]',
  switchKnob = (input) => input.nextElementSibling?.querySelector?.('.aether-switch-knob') || null,
  switchStartScale = false,
  checkboxMark = null,
  checkboxAttribute = 'data-aether-checkbox-uncheck',
  checkboxUncheckMs = 300
} = {}) {
  if (!root || typeof window === 'undefined') return () => {};
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pressed = new Map();
  const animations = new WeakMap();

  const btnSpring = sampleSpringFrames(260, 12, 0.94, 1);
  const btnKeyframes = btnSpring.frames.map((scale) => ({ scale: scaleFrame(scale) }));
  const softSpring = sampleSpringFrames(240, 15, 0.975, 1);
  const softKeyframes = softSpring.frames.map((scale) => ({ scale: scaleFrame(scale) }));
  const subtleSpring = sampleSpringFrames(240, 16, 0.985, 1);
  const subtleKeyframes = subtleSpring.frames.map((scale) => ({ scale: scaleFrame(scale) }));
  const switchSpring = sampleSpringFrames(200, 14, 1.35, 1);

  const findButton = (event) => {
    if (radioSelector) {
      const radio = event.target?.closest?.(radioSelector);
      if (radio && !radio.querySelector('input:disabled')) return radio;
    }
    const btn = event.target?.closest?.(selector);
    return btn && !btn.disabled && !btn.closest?.('[data-aether-no-spring]') ? btn : null;
  };

  const pressTier = (btn) => {
    if (tierFor) return tierFor(btn);
    if (btn.matches?.('.aether-dropzone')) return 'subtle';
    if (btn.matches?.('.aether-select, .aether-select-trigger, .aether-select-option, .aether-calendar-trigger, .aether-clock-trigger, .aether-details > summary')) return 'soft';
    return 'button';
  };

  const beginPress = (event, id) => {
    const btn = findButton(event);
    if (!btn || reducedMotion.matches || pressed.has(id)) return;
    animations.get(pressTarget(btn) || btn)?.cancel();
    pressed.set(id, btn);
    const tier = pressTier(btn);
    btn.setAttribute(attribute, attributeValue ? attributeValue(tier, btn) : (tier === 'button' ? '' : tier));
  };

  const endPress = (id) => {
    const btn = pressed.get(id);
    if (!btn) return;
    pressed.delete(id);
    if ([...pressed.values()].includes(btn)) return;
    btn.removeAttribute(attribute);
    const tier = pressTier(btn);
    const target = pressTarget(btn) || btn;
    if (!btn.isConnected || btn.disabled || reducedMotion.matches || typeof target.animate !== 'function') return;
    const spring = tier === 'subtle' ? subtleSpring : tier === 'soft' ? softSpring : btnSpring;
    const keyframes = tier === 'subtle' ? subtleKeyframes : tier === 'soft' ? softKeyframes : btnKeyframes;
    animations.set(target, target.animate(keyframes, spring.duration));
  };

  const onPointerDown = (e) => { if (e.button === 0) beginPress(e, e.pointerId); };
  const onPointerUp = (e) => endPress(e.pointerId);
  const onKeyDown = (e) => { if (e.key === ' ' || e.key === 'Enter') beginPress(e, e.key); };
  const onKeyUp = (e) => endPress(e.key);
  const onBlur = () => { for (const id of [...pressed.keys()]) endPress(id); };

  const onChange = (e) => {
    const input = e.target;
    if (!input?.matches?.('input[type="checkbox"]') || reducedMotion.matches) return;
    if (input.matches(switchSelector)) {
      const knob = switchKnob(input);
      if (!knob || typeof knob.animate !== 'function') return;
      const startScale = switchStartScale ? (parseFloat(getComputedStyle(knob).scale) || 1) : 1;
      animations.get(knob)?.cancel();
      const moveDuration = 160;
      const total = moveDuration + switchSpring.duration;
      const arrival = moveDuration / total;
      animations.set(knob, knob.animate([
        { scale: `${startScale} 1`, offset: 0, easing: 'ease-out' },
        { scale: '1.35 1', offset: arrival * 0.55 },
        ...switchSpring.frames.map((scale, i, arr) => ({
          scale: `${scale} 1`,
          offset: arrival + ((1 - arrival) * i) / (arr.length - 1)
        }))
      ], total));
      return;
    }
    const mark = checkboxMark ? checkboxMark(input) : (input.closest?.('.aether-check')?.querySelector('.aether-check-mark') || input);
    if (input.checked) {
      clearTimeout(checkboxUncheckTimers.get(mark));
      mark.removeAttribute(checkboxAttribute);
      return;
    }
    triggerCheckboxUncheck(input, { mark, attribute: checkboxAttribute, duration: checkboxUncheckMs });
  };

  root.addEventListener('pointerdown', onPointerDown, true);
  window.addEventListener('pointerup', onPointerUp, true);
  window.addEventListener('pointercancel', onPointerUp, true);
  root.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);
  window.addEventListener('blur', onBlur);
  root.addEventListener('change', onChange, true);

  const cleanup = () => {
    root.removeEventListener('pointerdown', onPointerDown, true);
    window.removeEventListener('pointerup', onPointerUp, true);
    window.removeEventListener('pointercancel', onPointerUp, true);
    root.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('keyup', onKeyUp, true);
    window.removeEventListener('blur', onBlur);
    root.removeEventListener('change', onChange, true);
  };
  cleanup.uncheck = (input) => triggerCheckboxUncheck(input, { mark: checkboxMark ? checkboxMark(input) : null, attribute: checkboxAttribute, duration: checkboxUncheckMs });
  return cleanup;
}

// --- src/motion/reorder.js ---
const activeReorderAnimations = new WeakMap();
function animateReorder(container, mutateFn, { duration = 300, easing = "cubic-bezier(.22, 1, .36, 1)", swap = null } = {}) {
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

// --- src/motion/text-selection.js ---
/**
 * Aether UI · Smooth Horizontal Drag-to-Select for Overflowing Text Inputs
 *
 * Uses Canvas text measurement and Intl.Segmenter to bound horizontal selection
 * scroll speed (8–480 px/s) independent of display refresh rate.
 */
function installSlowTextSelection(root) {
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

// --- src/shell/scroll-ratio.js ---
/** Synchronize relative scroll position without feedback writes below one pixel. */
function syncScrollRatio(from,to){
  if(!from||!to)return;
  const max=from.scrollHeight-from.clientHeight;
  const ratio=max>0?Math.max(0,Math.min(1,from.scrollTop/max)):1;
  const top=ratio*Math.max(0,to.scrollHeight-to.clientHeight);
  if(Math.abs(to.scrollTop-top)>1)to.scrollTop=top;
}

const AetherDepth = (() => {
// --- src/motion/depth.js ---
/**
 * Aether Depth · Dual-Axis Spatial Depth Page Transitions
 *
 * - Horizontal (`axis: 'x'`, default): global module paging; travel is 28% of stage width clamped to [72px, 260px].
 * - Vertical (`axis: 'y'`): in-module mode switch (e.g. batch <-> single); travel is 24% of stage height clamped to [64px, 220px].
 * Entrance scales from 0.68 -> 1.0, exit recedes to 0.59 with 47% exit duration, clipped strictly inside the rounded stage.
 */

const DEPTH_TURN_SPEEDS = Object.freeze({
  fast: 480,
  standard: 720,
  relaxed: 960,
  slow: 1320
});

function computeDepthTravel(viewportWidth = 720) {
  return Math.round(Math.min(260, Math.max(72, viewportWidth * 0.28)));
}

function computeDepthTravelY(viewportHeight = 640) {
  return Math.round(Math.min(220, Math.max(64, viewportHeight * 0.24)));
}

const activeExitAnims = new WeakMap();
const activeHandoffs = new WeakMap();

function clearDepthHandoff(stageEl) {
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

function animateDepthTransition(stageEl, nextNode, { direction = 1, duration = 480, axis = 'x' } = {}) {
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
return {DEPTH_TURN_SPEEDS, computeDepthTravel, computeDepthTravelY, clearDepthHandoff, animateDepthTransition};
})();

const AetherResponsive = (() => {
// --- src/motion/responsive.js ---
/**
 * Aether Adaptive & Conditional Motion
 *
 * Breakpoint FLIP transitions, list reorder, and accordion choreography:
 * - Responsive FLIP transition across large / medium / small layout breakpoints (280ms)
 * - FLIP list / grid reorder animation
 * - Smooth <details class="aether-details"> expand/collapse motion
 */

const responsiveAnimations = new WeakMap();

const DEFAULT_PARTICIPANTS = [
  '.aether-topbar .aether-menu-toggle',
  '.aether-topbar .aether-pill',
  '.aether-topbar .aether-crumb',
  '.aether-topbar .aether-page-state',
  '.aether-topbar .aether-subtitle',
  '.aether-topbar .aether-shortcuts',
  '.aether-topbar .aether-top-controls',
  '.aether-page-head > *',
  '.aether-grid > *',
  '.aether-row > *',
  '.aether-field-grid > *',
  '.aether-form-row > *',
  '.aether-stat-chips > *',
  '.aether-actions > *',
  '.aether-card',
  '[data-aether-flip]'
].join(',');

const EXIT_TEXT_SELECTOR = '.aether-page-state,.aether-subtitle,[data-aether-exit-text]';

function captureResponsiveMotion(consoleEl, currentLayout, nextLayout, { open = true, minimized = false, allowSameLayout = false } = {}) {
  if (!consoleEl || !currentLayout || (!allowSameLayout && currentLayout === nextLayout) || minimized || !open) return null;
  if (typeof consoleEl.animate !== 'function') return null;
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return null;

  const frame = consoleEl.getBoundingClientRect();
  const items = new Map();
  for (const node of consoleEl.querySelectorAll(DEFAULT_PARTICIPANTS)) {
    if (items.size >= 96) break;
    const rect = node.getBoundingClientRect();
    if (rect.height && (rect.bottom < frame.top || rect.top > frame.bottom)) continue;
    items.set(node, {
      x: rect.left - frame.left,
      y: rect.top - frame.top,
      visible: Boolean(rect.width && rect.height),
      width: rect.width,
      height: rect.height,
      exitText: node.matches?.(EXIT_TEXT_SELECTOR) ? node.textContent : null
    });
  }
  return items;
}

function finishResponsiveMotion(consoleEl, items) {
  if (!consoleEl || !items || !items.size) return;
  const frame = consoleEl.getBoundingClientRect();
  const pending = [];

  for (const node of items.keys()) responsiveAnimations.get(node)?.cancel();

  for (const [node, before] of items) {
    if (!node.isConnected) continue;
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      // Only decorative text gets an exit layer; never duplicate live controls.
      if (before.visible && before.exitText?.trim() && typeof document !== 'undefined') {
        const ghost = document.createElement('span');
        ghost.className = 'aether-responsive-exit-text';
        ghost.setAttribute('aria-hidden', 'true');
        ghost.textContent = before.exitText;
        Object.assign(ghost.style, {
          left: `${before.x}px`,
          top: `${before.y}px`,
          width: `${before.width}px`,
          height: `${before.height}px`
        });
        consoleEl.append(ghost);
        const fade = ghost.animate?.(
          [{ opacity: 0.8, translate: '0 0' }, { opacity: 0, translate: '0 -4px' }],
          { duration: 160, easing: 'ease-out' }
        );
        if (fade) fade.onfinish = fade.oncancel = () => ghost.remove();
        setTimeout(() => ghost.remove(), 200);
      }
      continue;
    }
    if (rect.bottom < frame.top || rect.top > frame.bottom) continue;
    const dx = before.x - (rect.left - frame.left);
    const dy = before.y - (rect.top - frame.top);
    if (before.visible && Math.abs(dx) < 3 && Math.abs(dy) < 3) continue;
    if (pending.some((item) => item.node.contains(node))) continue;
    pending.push({ node, before, dx, dy });
  }

  for (const { node, before, dx, dy } of pending) {
    const anim = node.animate([
      {
        translate: before.visible
          ? `${Math.max(-100, Math.min(100, dx))}px ${Math.max(-90, Math.min(90, dy))}px`
          : '0 6px',
        ...(before.visible ? {} : {opacity: 0})
      },
      { translate: '0 0', ...(before.visible ? {} : {opacity: Number(getComputedStyle(node).opacity)}) }
    ], { duration: 280, easing: 'cubic-bezier(.22, .8, .25, 1)' });
    responsiveAnimations.set(node, anim);
  }
}

function installDetailsMotion(root) {
  if (!root) return () => {};
  const supportsNative = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' &&
    CSS.supports('interpolate-size: allow-keywords') &&
    CSS.supports('selector(details::details-content)');
  if (supportsNative) return () => {};
  const active = new Map();

  const onClick = (e) => {
    const summary = e.target?.closest?.('details.aether-details > summary');
    if (!summary) return;
    const details = summary.parentElement;
    const body = summary.nextElementSibling;
    if (!details || !body || typeof body.animate !== 'function') return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    e.preventDefault();
    const previous=active.get(details);
    const isOpen=previous ? !previous.target : !details.open;
    const from=details.getBoundingClientRect().height;
    if(previous){previous.anim.onfinish=null;previous.anim.cancel();}
    details.open=isOpen;
    const to=details.getBoundingClientRect().height;
    details.open=true;
    const timing={duration:360,easing:'cubic-bezier(.25,.65,.25,1)',fill:'both'};
    const anim=details.animate([{height:from+'px',overflow:'hidden'},{height:to+'px',overflow:'hidden'}],timing);
    const entry={anim,target:isOpen};active.set(details,entry);
    anim.onfinish=()=>{if(active.get(details)!==entry)return;details.open=isOpen;active.delete(details);anim.cancel();};


  };

  root.addEventListener('click', onClick);
  return () => {root.removeEventListener('click',onClick);for(const [details,{anim,target}] of active){anim.onfinish=null;anim.cancel();details.open=target;}active.clear();};
}
return {captureResponsiveMotion, finishResponsiveMotion, animateReorder, installDetailsMotion};
})();

const AetherGeometry = (() => {
// --- src/shell/geometry.js ---
/**
 * Aether UI · Window geometry
 *
 * Pure resize/placement math shared by the shell and by applications that keep
 * their own window chrome (e.g. Console during its migration). Keeping this
 * function pure makes the resize contract testable without a DOM.
 */

const AETHER_WINDOW_SIZES = Object.freeze({
  large: [1180, 800],
  medium: [780, 720],
  small: [460, 760]
});

/**
 * Compute the next window box.
 *
 * @param {object} input
 * @param {'large'|'medium'|'small'} [input.layout]
 * @param {Record<string, number>} [input.layoutHeights]
 * @param {number|null} [input.left]
 * @param {number|null} [input.top]
 * @param {number|null} [input.previewWidth] live resize preview width
 * @param {number|null} [input.settledWidth] last committed resize width
 * @param {object|null} [input.resize] active drag state: edge/axis/left/right/top/bottom/centered/centerX
 * @param {{width:number,height:number}} input.viewport
 */
function computeResizeGeometry({
  layout = 'large',
  layoutHeights = {},
  left = null,
  top = null,
  previewWidth = null,
  settledWidth = null,
  resize = null,
  viewport
} = {}) {
  const vw = viewport.width;
  const vh = viewport.height;
  const [width, defaultHeight] = AETHER_WINDOW_SIZES[layout] || AETHER_WINDOW_SIZES.large;
  const height = Number(layoutHeights?.[layout]) || defaultHeight;

  let nextWidth = Math.min(previewWidth ?? settledWidth ?? width, Math.max(280, vw - 16));
  let nextHeight = Math.min(height, Math.max(160, vh - 16));
  let nextLeft = left;
  let nextTop = top;

  if (resize) {
    const maxHeight = Math.max(1, resize.edge.includes('top') ? resize.bottom - 8 : vh - resize.top - 8);
    if (resize.centered && resize.axis !== 'height') {
      const maxWidth = Math.max(1, Math.min(resize.centerX - 8, vw - resize.centerX - 8) * 2);
      nextWidth = Math.min(nextWidth, maxWidth);
      nextLeft = Math.round(resize.centerX - nextWidth / 2);
    } else {
      const maxWidth = Math.max(1, resize.edge.includes('left') ? resize.right - 8 : vw - resize.left - 8);
      nextWidth = Math.min(nextWidth, maxWidth);
      nextLeft = resize.edge.includes('left') ? resize.right - nextWidth : resize.left;
    }
    nextHeight = Math.min(nextHeight, maxHeight);
    nextTop = resize.edge.includes('top') ? resize.bottom - nextHeight : resize.top;
  }

  if (nextLeft == null) nextLeft = Math.round(Math.max(16, (vw - nextWidth) / 2));
  if (nextTop == null) nextTop = Math.round(Math.max(16, (vh - nextHeight) / 2 - 8));
  nextLeft = Math.min(Math.max(-nextWidth + 160, nextLeft), vw - 160);
  nextTop = Math.min(Math.max(0, nextTop), Math.max(8, vh - nextHeight - 8));

  return { width: nextWidth, height: nextHeight, left: nextLeft, top: nextTop };
}

/**
 * Clamp a dragged window position so at least 160px of the window stays visible
 * horizontally and the titlebar never leaves the viewport.
 */
function computeDragPosition({ left, top, width, viewport }) {
  const vw = viewport.width;
  const vh = viewport.height;
  return {
    left: Math.min(Math.max(-width + 160, left), vw - 120),
    top: Math.min(Math.max(0, top), vh - 64)
  };
}

/**
 * Keyframes for the window <-> floating-ball flight.
 * Pure math from the two rects, so hosts can reuse the exact Console motion.
 */
function computeBallTransitionFrames({ frame, ball, minimized = false, borderRadius = '24px' }) {
  const x = ball.left + ball.width / 2 - (frame.left + frame.width / 2);
  const y = ball.top + ball.height / 2 - (frame.top + frame.height / 2);
  const scale = ball.width / Math.max(frame.width, frame.height);
  const base = minimized ? 'translateX(-50%) ' : '';
  return [
    { transformOrigin: 'center', transform: `${base}translate(0, 0) scale(1)`, borderRadius, opacity: 1 },
    { transformOrigin: 'center', transform: `${base}translate(${x}px, ${y}px) scale(${scale})`, borderRadius: '50%', opacity: 0 }
  ];
}

const RESIZE_LAYOUT_THRESHOLDS = Object.freeze({
  largeToMedium: 930,
  mediumToSmall: 550,
  smallToMedium: 650,
  mediumToLarge: 1030
});

/** Hysteresis-based layout tier for a live resize width. */
function resolveResizeLayout(layout, width, thresholds = RESIZE_LAYOUT_THRESHOLDS) {
  let next = layout;
  if (next === 'large' && width < thresholds.largeToMedium) next = 'medium';
  if (next === 'medium' && width < thresholds.mediumToSmall) next = 'small';
  if (next === 'small' && width > thresholds.smallToMedium) next = 'medium';
  if (next === 'medium' && width > thresholds.mediumToLarge) next = 'large';
  return next;
}

/** Maximum width a resize may reach without losing the anchored edge. */
function computeResizeMaxWidth({ centered, edgeLeft, bounds }) {
  const { left, right, centerX, viewportWidth } = bounds;
  return centered
    ? Math.max(1, Math.min(centerX - 8, viewportWidth - centerX - 8) * 2)
    : Math.max(1, edgeLeft ? right - 8 : viewportWidth - left - 8);
}

/** Maximum height a resize may reach without losing the anchored edge. */
function computeResizeMaxHeight({ edgeTop, top, bottom, viewportHeight }) {
  return Math.max(1, edgeTop ? bottom - 8 : viewportHeight - top - 8);
}

/** Aura rectangle/radius/size for the window (or minimized island). */
function computeWindowAuraGeometry(rect, { minimized = false, portrait = false, spread = 16, scale = 1 } = {}) {
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
    borderRadius: minimized ? 27 : portrait ? 24 : 32,
    size: Math.ceil(Math.hypot(rect.width + spread, rect.height + spread) * scale)
  };
}

/** Whether the running aura should be visible for the given host state. */
function isWindowAuraVisible(state = {}) {
  return Boolean(
    !state.documentHidden && state.open && !state.closing &&
    state.working && !state.morphing && !state.hidden
  );
}
return {computeResizeGeometry, computeDragPosition, computeBallTransitionFrames, resolveResizeLayout, computeResizeMaxWidth, computeResizeMaxHeight, computeWindowAuraGeometry, isWindowAuraVisible, RESIZE_LAYOUT_THRESHOLDS, AETHER_WINDOW_SIZES};
})();

const AetherConditionalMotion = (() => {
// --- src/motion/conditional.js ---
/** Aether Motion · coordinated conditional panels (UI only). */
const conditionalMotion = new WeakMap();
const conditionalContainerMotion = new WeakMap();
const conditionalShiftMotion = new WeakMap();
function getGridRowGap(parent) {
  if (!parent) return 0;
  const pStyle = getComputedStyle(parent);
  if (!(pStyle.display || '').includes('grid')) return 0;
  const rowGap = parseFloat(pStyle.rowGap);
  return Number.isFinite(rowGap) && rowGap > 0 ? rowGap : 0;
}
function isGridWithRowGap(parent) {
  return getGridRowGap(parent) > 0;
}
function animateGridContainer(parent, before, after) {
  if (!parent || !parent.isConnected || !before || !after ||
      (document.hidden || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) || typeof parent.animate !== 'function') return;
  conditionalContainerMotion.get(parent)?.cancel();
  const effect = parent.animate(
    [
      { height: before + 'px', boxSizing: 'border-box', overflow: 'clip', overflowClipMargin: '18px' },
      { height: after + 'px', boxSizing: 'border-box', overflow: 'clip', overflowClipMargin: '18px' }
    ],
    { duration: 240, easing: 'cubic-bezier(.25,.8,.25,1)' }
  );
  conditionalContainerMotion.set(parent, effect);
  effect.onfinish = () => { if (conditionalContainerMotion.get(parent) === effect) conditionalContainerMotion.delete(parent); };
}
function animateFollowingGridSiblings(parent, closingNodes) {
  const rowGap = getGridRowGap(parent);
  if (!rowGap || !parent.children || !closingNodes.length ||
      (document.hidden || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)) return;
  const closingSet = new Set(closingNodes);
  let closedAbove = 0;
  for (const child of parent.children) {
    if (closingSet.has(child)) {
      closedAbove++;
      continue;
    }
    if (!closedAbove || child.hidden || typeof child.animate !== 'function') continue;
    const shift = -closedAbove * rowGap;
    conditionalShiftMotion.get(child)?.cancel();
    const effect = child.animate(
      [{ transform: 'translateY(0px)' }, { transform: `translateY(${shift}px)` }],
      { duration: 240, easing: 'cubic-bezier(.25,.8,.25,1)', fill: 'both' }
    );
    conditionalShiftMotion.set(child, effect);
    effect.onfinish = () => {
      if (conditionalShiftMotion.get(child) === effect) {
        conditionalShiftMotion.delete(child);
        effect.cancel();
      }
    };
  }
}
function collapsedRowGap(node, rect) {
  const parent = node.parentElement;
  if (!parent || !parent.children || parent.children.length < 2) return 0;
  const pStyle = getComputedStyle(parent);
  const display = pStyle.display || '';
  if (!display.includes('flex') || !(pStyle.flexDirection || '').startsWith('column')) return 0;
  const rowGap = parseFloat(pStyle.rowGap);
  if (!Number.isFinite(rowGap) || rowGap <= 0) return 0;
  for (const sib of parent.children) {
    if (sib === node || sib.hidden) continue;
    const sRect = sib.getBoundingClientRect?.();
    if (!sRect || (sRect.width === 0 && sRect.height === 0)) continue;
    if (sRect.bottom <= rect.top + 1 || sRect.top >= rect.bottom - 1) return rowGap;
  }
  return 0;
}
function applyConditionalVisible(node, show, immediate = false, compact = false, managedParent = false) {
  if (!node) return;
  let state = conditionalMotion.get(node);
  if (!state) {
    state = { show: !node.hidden, animation: null };
    conditionalMotion.set(node, state);
  }
  if (immediate) {
    state.animation?.cancel();
    state.animation = null;
    state.deferred = null;
    state.show = show;
    node.inert = !show;
    node.hidden = !show;
    return;
  }
  if (state.show === show) return;
  const parent = !managedParent && isGridWithRowGap(node.parentElement) ? node.parentElement : null;
  const parentBefore = parent ? parent.getBoundingClientRect().height : 0;
  state.show = show;
  state.deferred = null;
  const wasAnimating = !!state.animation;
  const old = node.getBoundingClientRect().height;
  const prevStyle = wasAnimating ? getComputedStyle(node) : null;
  state.animation?.cancel();
  state.animation = null;
  let parentAfter = 0;
  if (parent) {
    conditionalContainerMotion.get(parent)?.cancel();
    node.hidden = !show;
    parentAfter = parent.getBoundingClientRect().height;
  }
  node.inert = false;
  node.hidden = false;
  if (!node.isConnected || !node.getClientRects().length || node.closest('[hidden]') ||
      (document.hidden || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) || typeof node.animate !== 'function') {
    node.hidden = !show;
    node.inert = !show;
    return;
  }
  const rect = node.getBoundingClientRect();
  const full = rect.height;
  const style = compact ? null : getComputedStyle(node);
  const gap = collapsedRowGap(node, rect);
  const gapMargin = gap ? -gap + 'px' : '0px';
  const expanded = compact
    ? (gap ? { height: full + 'px', marginBottom: getComputedStyle(node).marginBottom } : { height: full + 'px' })
    : { height: full + 'px', opacity: 1, paddingTop: style.paddingTop, paddingBottom: style.paddingBottom,
        marginTop: style.marginTop, marginBottom: style.marginBottom, borderTopWidth: style.borderTopWidth, borderBottomWidth: style.borderBottomWidth };
  const collapsed = compact
    ? (gap ? { height: '0px', marginBottom: gapMargin } : { height: '0px' })
    : { height: '0px', opacity: 0, paddingTop: '0px', paddingBottom: '0px', marginTop: '0px', marginBottom: gapMargin, borderTopWidth: '0px', borderBottomWidth: '0px' };
  const from = wasAnimating
    ? (compact
        ? (gap ? { height: old + 'px', marginBottom: prevStyle.marginBottom } : { height: old + 'px' })
        : { height: old + 'px', opacity: Number(prevStyle.opacity), paddingTop: prevStyle.paddingTop, paddingBottom: prevStyle.paddingBottom,
            marginTop: prevStyle.marginTop, marginBottom: prevStyle.marginBottom, borderTopWidth: prevStyle.borderTopWidth, borderBottomWidth: prevStyle.borderBottomWidth })
    : (old > 0 ? expanded : collapsed);
  const to = show ? expanded : collapsed;
  node.inert = !show;
  const effect = node.animate([from, to].map(frame => ({ ...frame, boxSizing: 'border-box', overflow: 'clip', contain: 'layout style', minHeight: '0px' })),
    { duration: 240, easing: 'cubic-bezier(.25,.8,.25,1)', fill: 'both' });
  state.animation = effect;
  if (parent) {
    animateGridContainer(parent, parentBefore, parentAfter);
    if (!show) animateFollowingGridSiblings(parent, [node]);
  }
  effect.onfinish = () => {
    if (state.animation !== effect) return;
    node.hidden = !state.show;
    node.inert = !state.show;
    state.animation = null;
    effect.cancel();
    const deferred = state.deferred;
    state.deferred = null;
    if (!state.show) deferred?.();
  };
}
// Resolve descendants first when a containing panel changes visibility, so parent
// height is measured against its final children and nested animations cannot jump.
function applyConditionalGroup(nodes, flags) {
  const changes = new Set(nodes.filter(node => conditionalMotion.has(node) &&
    conditionalMotion.get(node).show !== !!flags.get(node)));
  const gridParents = new Map();
  for (const node of changes) {
    const parent = node.parentElement;
    if (parent && !changes.has(parent) && isGridWithRowGap(parent) && !gridParents.has(parent)) {
      gridParents.set(parent, { before: parent.getBoundingClientRect().height, after: 0 });
    }
  }
  if (gridParents.size) {
    const saved = [];
    for (const parent of gridParents.keys()) conditionalContainerMotion.get(parent)?.cancel();
    for (const node of changes) {
      const st = conditionalMotion.get(node);
      saved.push([node, node.hidden, st.animation]);
      if (st.animation) st.animation.pause();
      node.hidden = !flags.get(node);
    }
    for (const [parent, info] of gridParents) info.after = parent.getBoundingClientRect().height;
    for (const [node, wasHidden, anim] of saved) {
      node.hidden = wasHidden;
      if (anim) anim.play();
    }
  }
  const deferred = new Map();
  for (const node of [...nodes].reverse()) {
    let nested = false, closing = null;
    for (let parent = node.parentElement; parent; parent = parent.parentElement) {
      const state = conditionalMotion.get(parent);
      if (changes.has(parent) || (state?.animation && !state.show)) {
        nested = true;
        if (flags.has(parent) ? !flags.get(parent) : state?.show === false) closing = parent;
      }
    }
    if (closing) {
      if (!deferred.has(closing)) deferred.set(closing, []);
      deferred.get(closing).push([node, !!flags.get(node)]);
    } else {
      applyConditionalVisible(node, !!flags.get(node), nested, false, gridParents.has(node.parentElement));
    }
  }
  for (const [parent, info] of gridParents) {
    animateGridContainer(parent, info.before, info.after);
    const closingInParent = [...changes].filter(n => n.parentElement === parent && !flags.get(n));
    if (closingInParent.length) animateFollowingGridSiblings(parent, closingInParent);
  }
  for (const [parent, children] of deferred) {
    const state = conditionalMotion.get(parent);
    const finish = () => children.forEach(([node, show]) => applyConditionalVisible(node, show, true));
    if (state?.animation && !state.show) state.deferred = finish;
    else finish();
  }
}
// Bed selection also rebuilds rows inside an already expanded field.
const conditionalResize = new WeakMap();
function resizeConditionalContent(node, mutate) {
  const before = node.getBoundingClientRect().height;
  conditionalResize.get(node)?.cancel();
  mutate();
  const after = node.getBoundingClientRect().height;
  if (!before || !after || Math.abs(before - after) < 1 || !node.isConnected ||
      (document.hidden || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) || typeof node.animate !== 'function') return;
  const effect = node.animate([{ height: before + 'px', overflow: 'clip', overflowClipMargin: '18px' }, { height: after + 'px', overflow: 'clip', overflowClipMargin: '18px' }],
    { duration: 240, easing: 'cubic-bezier(.25,.8,.25,1)' });
  conditionalResize.set(node, effect);
  effect.onfinish = () => { if (conditionalResize.get(node) === effect) conditionalResize.delete(node); };
}



/** Public Aether conditional UI API; flags are positional, not business field names. */
function setConditionalVisible(node, visible, {immediate=false, compact=false, managedParent=false, initialImmediate=false}={}) {
  applyConditionalVisible(node, !!visible, immediate || (initialImmediate && !conditionalMotion.has(node)), compact, managedParent);
}
function setConditionalGroup(nodes, flags, {immediate=false, initialImmediate=false}={}) {
  nodes=[...nodes];
  if(initialImmediate) nodes.forEach((node,i)=>{if(!conditionalMotion.has(node))applyConditionalVisible(node,!!flags[i],true);});
  if(immediate){nodes.forEach((node,i)=>applyConditionalVisible(node,!!flags[i],true));return;}
  for(const node of nodes) if(!conditionalMotion.has(node)) conditionalMotion.set(node,{show:!node.hidden,animation:null});
  applyConditionalGroup(nodes,new Map(nodes.map((node,i)=>[node,!!flags[i]])));
}

/**
 * Smooth 0px-jump row expand/collapse primitive for flex-column lists.
 * Uses overflow:clip + 18px clip margin when expanding so 3D shadows never pop,
 * and overflow:hidden + fill:forwards when collapsing so removal has 0px jump.
 */
function animateRowFold(row, expanding, onDone) {
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduced || typeof row?.animate !== 'function' || !row.isConnected) {
    onDone?.();
    return null;
  }
  const cs = getComputedStyle(row);
  const rect = row.getBoundingClientRect();
  const h = rect.height || 36;
  const gap = collapsedRowGap(row, rect);
  const mt = parseFloat(cs.marginTop) || 0;
  const mb = parseFloat(cs.marginBottom) || 0;
  const pt = parseFloat(cs.paddingTop) || 0;
  const pb = parseFloat(cs.paddingBottom) || 0;
  const bt = parseFloat(cs.borderTopWidth) || 0;
  const bb = parseFloat(cs.borderBottomWidth) || 0;
  const overflowStyle = expanding
    ? { overflow: 'clip', overflowClipMargin: '18px' }
    : { overflow: 'hidden' };
  const collapsed = {
    height: '0px', minHeight: '0px',
    marginTop: '0px', marginBottom: gap ? (-gap + 'px') : '0px',
    paddingTop: '0px', paddingBottom: '0px',
    borderTopWidth: '0px', borderBottomWidth: '0px',
    opacity: 0, ...overflowStyle
  };
  const expanded = {
    height: h + 'px', minHeight: '0px',
    marginTop: mt + 'px', marginBottom: mb + 'px',
    paddingTop: pt + 'px', paddingBottom: pb + 'px',
    borderTopWidth: bt + 'px', borderBottomWidth: bb + 'px',
    opacity: 1, ...overflowStyle
  };
  const anim = row.animate(expanding ? [collapsed, expanded] : [expanded, collapsed], {
    duration: 240,
    easing: 'cubic-bezier(.25,.8,.25,1)',
    fill: expanding ? 'none' : 'forwards'
  });
  anim.onfinish = () => onDone?.();
  anim.oncancel = () => onDone?.();
  return anim;
}
return {setConditionalVisible,setConditionalGroup,resizeConditionalContent,animateRowFold};
})();

const AetherAutoSave = (() => {
// --- src/storage/autosave.js ---
/** Aether AutoSave: app-owned snapshots, coalesced writes and explicit verification.
 * write/readBack may return promises; synchronous adapters flush immediately.
 */
function createAutoSaveManager({onError=()=>{},windowTarget=globalThis.window,documentTarget=globalThis.document}={}){
  const pending=new Set(),writers=new Set();
  let destroyed=false;
  function create({read,write,readBack,equals=(a,b)=>JSON.stringify(a)===JSON.stringify(b),interval=120}){
    if(destroyed)throw Error('AutoSave manager disposed');
    let timer=null,revision=0,saved=0,inFlight=null,disposed=false;
    const clear=()=>{if(timer!==null)clearTimeout(timer);timer=null;};
    const report=error=>{try{onError(error);}catch{}};
    function flush(){
      clear();
      if(disposed)return;
      if(inFlight)return inFlight;
      if(saved===revision)return;
      const version=revision;
      const finish=()=>{saved=version;if(saved===revision)pending.delete(writer);};
      const fail=error=>{pending.add(writer);throw error;};
      try{
        const snapshot=structuredClone(read());
        const check=()=>{if(!readBack)return;const actual=readBack();const validate=value=>{if(!equals(value,snapshot))throw Error('AutoSave read-back mismatch');};return actual?.then?Promise.resolve(actual).then(validate):validate(actual);};
        const result=write(snapshot);
        const outcome=result?.then?Promise.resolve(result).then(check):check();
        if(outcome?.then){
          inFlight=Promise.resolve(outcome).then(finish,fail).finally(()=>{inFlight=null;if(saved===version&&saved!==revision&&!disposed)safeFlush();});
          return inFlight;
        }
        finish();
      }catch(error){return fail(error);}
    }
    function safeFlush(){try{const result=flush();result?.catch(report);}catch(error){report(error);}}
    function save(){if(disposed)return;revision++;pending.add(writer);if(timer===null)timer=setTimeout(()=>{timer=null;safeFlush();},interval);}
    async function verify(){
      if(disposed)throw Error('AutoSave writer disposed');
      if(saved===revision)save();
      while(saved!==revision||inFlight){await flush();}
    }
    function dispose(){clear();disposed=true;pending.delete(writer);writers.delete(writer);}
    const writer={save,flush,safeFlush,verify,dispose,get dirty(){return saved!==revision;}};
    writers.add(writer);return writer;
  }
  function flushPending(){for(const writer of [...pending])writer.safeFlush();}
  async function verifyPending(){for(const writer of [...pending])await writer.verify();}
  const hidden=()=>{if(documentTarget?.hidden)flushPending();};
  windowTarget?.addEventListener?.('pagehide',flushPending);
  documentTarget?.addEventListener?.('visibilitychange',hidden);
  function bind(root){const handler=()=>queueMicrotask(flushPending);for(const event of ['change','focusout'])root.addEventListener?.(event,handler);return ()=>{for(const event of ['change','focusout'])root.removeEventListener?.(event,handler);};}
  return {create,flushPending,verifyPending,bind,destroy(){destroyed=true;windowTarget?.removeEventListener?.('pagehide',flushPending);documentTarget?.removeEventListener?.('visibilitychange',hidden);for(const writer of [...writers])writer.dispose();}};
}
return {createAutoSaveManager};
})();

const AetherIcons = (() => {
// --- src/shell/icons.js ---
/**
 * Aether UI · Crisp 24×24 Stroke SVG Icon Set
 */

const AETHER_ICONS = {
  spark: '<path d="M12 2.8c.5 4.2 2 6.4 6.2 7.2-4.2.8-5.7 3-6.2 7.2-.5-4.2-2-6.4-6.2-7.2 4.2-.8 5.7-3 6.2-7.2Z"/><path d="M19 15.4c.2 1.7.9 2.6 2.6 3-1.7.4-2.4 1.3-2.6 3-.2-1.7-.9-2.6-2.6-3 1.7-.4 2.4-1.3 2.6-3Z"/>',
  home: '<path d="M3 10.7 12 3.5l9 7.2"/><path d="M5.5 9.4V20.5h13V9.4"/><path d="M9.7 20.5v-6.2h4.6v6.2"/>',
  console: '<rect x="2.75" y="3.75" width="18.5" height="16.5" rx="4.2"/><path d="M3.2 8.8h17.6"/><circle cx="6.4" cy="6.3" r=".8" fill="currentColor" stroke="none"/><circle cx="9.2" cy="6.3" r=".8" fill="currentColor" stroke="none"/><path d="M7.5 12v5M12 11.4v5.6M16.5 12.8v4.2"/><circle cx="7.5" cy="14" r="1.35" fill="currentColor" stroke="none"/><circle cx="12" cy="15.2" r="1.35" fill="currentColor" stroke="none"/><circle cx="16.5" cy="13.3" r="1.35" fill="currentColor" stroke="none"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.1" fill="currentColor" stroke="none"/><circle cx="13" cy="8.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="11.5" r="1.1" fill="currentColor" stroke="none"/><path d="M12.5 16.5a2 2 0 1 0 2-2"/>',
  sliders: '<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="17" r="2" fill="currentColor"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7.5 9.5 3 2.5-3 2.5M12.5 14.5h4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.4v2.2M12 19.4v2.2M2.4 12h2.2M19.4 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/>',
  moon: '<path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4Z"/>',
  monitor: '<rect x="3.5" y="4.5" width="17" height="12.5" rx="2"/><path d="M12 17v3M8 20h8"/>',
  minus: '<path d="M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  play: '<path d="m8.4 5.6 9.4 6.4-9.4 6.4Z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  check: '<path d="m5 12.4 4.4 4.4L19 6.8"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  arrowUp: '<path d="M12 19V5"/><path d="m6.5 10.5 5.5-5.5 5.5 5.5"/>',
  trash: '<path d="M4 7h16"/><path d="M9.5 7V4.6h5V7"/><path d="M6.4 7l1 13.4h9.2L17.6 7"/><path d="M10 11.2v5.8M14 11.2v5.8"/>',
  clock: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3.2 2"/>',
  search: '<circle cx="11" cy="11" r="6.4"/><path d="m16 16 4.2 4.2"/>',
  download: '<path d="M12 4v11"/><path d="m7.6 10.8 4.4 4.4 4.4-4.4"/><path d="M5 19.4h14"/>',
  shield: '<path d="M12 3 5 6v5.4c0 4.3 2.9 7.4 7 9.6 4.1-2.2 7-5.3 7-9.6V6Z"/><path d="m9 12 2.1 2.1L15.4 9.8"/>',
  filter: '<path d="M4 5.6h16l-6.2 7.2v6l-3.6 1.6v-7.6Z"/>',
  copy: '<rect x="8.2" y="8.2" width="11.6" height="11.6" rx="2.4"/><path d="M15.8 8.2V4.2H4.2v11.6h4"/>',
  alert: '<path d="M12 4 3.2 20h17.6Z"/><path d="M12 9.6v4.6M12 17.2v.2"/>',
  rotate: '<path d="M20 11.4a8 8 0 1 0-2.3 6.2"/><path d="M20 5.4v6h-6"/>',
  maximize: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
  restore: '<rect x="7" y="7" width="12" height="12" rx="2"/><path d="M5 16H4V4h12v1"/>',
  drag: '<circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/>',
  bolt: '<path d="M13 2.5 4.8 13h6.4L10.5 21.5 19.2 11h-6.4Z"/>',
  calendar: '<rect x="3.5" y="5.5" width="17" height="15" rx="3"/><path d="M7.5 3.5v4M16.5 3.5v4M3.5 10h17"/>',
  calendarCheck: '<rect x="3.5" y="5.5" width="17" height="15" rx="3"/><path d="M7.5 3.5v4M16.5 3.5v4M3.5 10h17M7 14h4m-4 3h3m3-2 1.8 1.8 3-3"/>',
  logo: '<rect x="2.75" y="3.75" width="18.5" height="16.5" rx="4.2"/><path d="M3.2 8.8h17.6"/><circle cx="6.4" cy="6.3" r=".8" fill="currentColor" stroke="none"/><circle cx="9.2" cy="6.3" r=".8" fill="currentColor" stroke="none"/><path d="M7.5 12v5M12 11.4v5.6M16.5 12.8v4.2"/><circle cx="7.5" cy="14" r="1.35" fill="currentColor" stroke="none"/><circle cx="12" cy="15.2" r="1.35" fill="currentColor" stroke="none"/><circle cx="16.5" cy="13.3" r="1.35" fill="currentColor" stroke="none"/>',
  text: '<path d="M5 6.4h14"/><path d="M12 6.4v13"/><path d="M8.4 19.4h7.2"/>',
  image: '<rect x="3.2" y="4.4" width="17.6" height="15.2" rx="3.2"/><circle cx="8.6" cy="9.6" r="1.5"/><path d="m4.6 17 4.5-4.6 3.3 3.2 2.7-2.8 4.3 4.2"/>',
  note: '<path d="M6 3.6h9.2L19 7.4v13H6Z"/><path d="M15 3.8v4h4"/><path d="M9 11.4h6M9 15h6M9 18.2h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  stop: '<rect x="6.4" y="6.4" width="11.2" height="11.2" rx="2"/>',
  arrow: '<path d="M5 12h13"/><path d="m13.4 6.6 5.4 5.4-5.4 5.4"/>',
  user: '<circle cx="12" cy="8.5" r="3.6"/><path d="M5.2 19.4c1.3-3.4 4-5.1 6.8-5.1s5.5 1.7 6.8 5.1"/>',
  eye: '<path d="M2.6 12s3.5-6 9.4-6 9.4 6 9.4 6-3.5 6-9.4 6-9.4-6-9.4-6Z"/><circle cx="12" cy="12" r="2.6"/>',
  eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 6.2A9.8 9.8 0 0 1 12 6c5.9 0 9.4 6 9.4 6a16.8 16.8 0 0 1-3.1 3.8"/><path d="M6.4 6.6A16.5 16.5 0 0 0 2.6 12s3.5 6 9.4 6c1.5 0 2.9-.3 4.1-.9"/>'
};

/** Register host-specific or domain icons into the shared icon registry. */
function registerIcons(map) {
  if (!map || typeof map !== 'object') return AETHER_ICONS;
  for (const [name, svgBody] of Object.entries(map)) {
    if (name && typeof svgBody === 'string') AETHER_ICONS[name] = svgBody;
  }
  return AETHER_ICONS;
}

let scopedSvgSeq = 0;

/** Rewrite SVG <defs> ids and url(#...) / href="#..." references to prevent multi-instance collisions. */
function scopeSvgIds(svg, prefix = 'aether-svg') {
  if (typeof svg !== 'string' || !svg.includes('id=')) return String(svg ?? '');
  const seq = ++scopedSvgSeq;
  const ids = new Map();
  const tagged = svg.replace(/\bid="([^"]+)"/g, (match, id) => {
    const next = `${prefix}-${seq}-${id}`;
    ids.set(id, next);
    return `id="${next}"`;
  });
  if (!ids.size) return tagged;
  return tagged
    .replace(/url\(#([^)]+)\)/g, (match, id) => (ids.has(id) ? `url(#${ids.get(id)})` : match))
    .replace(/(\b(?:xlink:)?href=")#([^"]+)"/g, (match, attr, id) => (ids.has(id) ? `${attr}#${ids.get(id)}"` : match));
}

function icon(name, cls = '') {
  const body = AETHER_ICONS[name] || AETHER_ICONS.spark;
  return `<svg class="aether-ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}
return {AETHER_ICONS, registerIcons, scopeSvgIds, icon};
})();

const AetherScrollbar = (() => {
// --- src/shell/scrollbar.js ---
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

const AetherFeedback = (() => {
// --- src/shell/toast.js ---
/**
 * Aether UI · Floating Toast Manager
 */

function escapeHTML(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function createToastManager(container) {
  const timers = new Set(), frames = new Set();
  const later = (fn,ms) => { const id=setTimeout(()=>{timers.delete(id);fn();},ms);timers.add(id); };
  function toast(message, type = 'info', duration = 2600) {
    if (!container) return;
    const item = document.createElement('div');
    item.className = `aether-toast ${type}`;
    const glyph = type === 'error' ? '!' : type === 'success' ? '✓' : 'i';
    item.innerHTML = `<span class="aether-toast-glyph">${glyph}</span><span class="aether-toast-msg">${escapeHTML(message)}</span>`;
    container.append(item);
    const frame=requestAnimationFrame(()=>{frames.delete(frame);item.classList.add('in');});frames.add(frame);
    later(() => {
      item.classList.remove('in');
      later(() => item.remove(), 260);
    }, duration);
  }
  toast.destroy=()=>{timers.forEach(clearTimeout);frames.forEach(cancelAnimationFrame);timers.clear();frames.clear();container?.replaceChildren();};
  return toast;
}
// --- src/shell/confirm.js ---
/**
 * Aether UI · In-Console Confirmation Dialog
 *
 * Sculpted confirmation modal with flowing Aether Aura, keyboard Escape support,
 * backdrop dismissal, focus management, and single-active instance cleanup.
 */

function escapeConfirmHTML(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function createConfirmDialog(mount) {
  let activeCleanup = null;

  function confirm(message, options = {}) {
    const {
      title = '二次确认',
      eyebrow = '等待确认',
      confirmText = '确认',
      cancelText = '取消',
      tone = 'danger'
    } = options;
    if (activeCleanup) activeCleanup(false);
    const target = typeof mount === 'function' ? mount() : mount;
    if (!target) return Promise.resolve(false);

    return new Promise((resolve) => {
      const backdrop = document.createElement('div');
      backdrop.className = 'aether-confirm-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-label', title);

      const confirmCls = tone === 'primary' ? 'aether-btn primary' : 'aether-btn danger';
      backdrop.innerHTML = `
        <div class="aether-confirm-dialog">
          <div class="aether-confirm-aura" aria-hidden="true">
            <div class="aether-confirm-aura-halo"><div class="aether-confirm-aura-spinner"></div></div>
            <div class="aether-confirm-aura-glow"></div>
          </div>
          <div class="aether-confirm-surface">
            <div class="aether-confirm-head">
              <span class="aether-confirm-eyebrow"><span class="aether-confirm-dot"></span>${escapeConfirmHTML(eyebrow)}</span>
              <h3 class="aether-confirm-title">${escapeConfirmHTML(title)}</h3>
            </div>
            <p class="aether-confirm-msg">${escapeConfirmHTML(message)}</p>
            <div class="aether-confirm-actions">
              <button class="aether-btn" type="button" data-aether-confirm="cancel">${escapeConfirmHTML(cancelText)}</button>
              <button class="${confirmCls}" type="button" data-aether-confirm="ok">${escapeConfirmHTML(confirmText)}</button>
            </div>
          </div>
        </div>
      `;

      const cancelBtn = backdrop.querySelector('[data-aether-confirm="cancel"]');
      const okBtn = backdrop.querySelector('[data-aether-confirm="ok"]');
      let settled = false;

      const done = (result) => {
        if (settled) return;
        settled = true;
        if (activeCleanup === done) activeCleanup = null;
        document.removeEventListener('keydown', onKey, true);
        backdrop.classList.remove('in');
        setTimeout(() => backdrop.remove(), 220);
        resolve(result);
      };

      const onKey = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          done(false);
        }
      };

      activeCleanup = done;
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) done(false);
      });
      cancelBtn.onclick = () => done(false);
      okBtn.onclick = () => done(true);
      document.addEventListener('keydown', onKey, true);
      target.append(backdrop);
      requestAnimationFrame(() => {
        backdrop.classList.add('in');
        cancelBtn.focus?.();
      });
    });
  }

  confirm.destroy = () => {
    if (activeCleanup) activeCleanup(false);
  };

  return confirm;
}
return {createToastManager, createConfirmDialog};
})();

const AetherDocked = (() => {
// --- src/shell/docked.js ---
/**
 * Aether UI · Docked Console Shell (static rail)
 *
 * A second shell variant for hosts that already own their layout CSS (Console).
 * It renders the same DOM/ids/classes the host uses, so styles and behaviour do
 * not drift when the markup moves into Aether.
 */

function renderDockedShell({
  version = 'dev',
  author = '',
  icon = () => '',
  layout = 'large',
  open = true,
  themeId = 'iris',
  statusText = 'Ready',
  brand = { eyebrow: '', name: '', title: '' },
  shortcuts = [],
  islandGradient = ['#ff3b7f', '#38bdf8', '#a855f7'],
  islandGradientId = 'aetherIslandGrad',
  ballGradient = ['#ff3b7f', '#38bdf8', '#a855f7', '#4ae3a8'],
  ballGradientId = 'aetherBallGrad',
  floating = { toTop: '回到顶部', resume: '继续当前步骤', pause: '暂停任务' },
  ball = { label: '', title: '' }
} = {}) {
  const layoutClass = layout === 'small' ? ' portrait' : '';
  const compactClass = layout !== 'large' ? ' compact-layout' : '';
  const hidden = open ? '' : ' hidden';
  const stops = (colors, offsets) => colors.map((color, index) =>
    `          <stop offset="${offsets[index]}%" stop-color="${color}"></stop>`).join('\n');
  const islandStops = stops(islandGradient, [0, 50, 100]);
  const ballStops = stops(ballGradient, [0, 38, 72, 100]);
  const themeLabel = themeId ? `Aether / ${themeId.charAt(0).toUpperCase()}${themeId.slice(1)}` : 'Aether UI';
  const shortcutsHtml = shortcuts.map(({ id, label, title, ariaLabel }) =>
    `          <button class="aether-win-btn aether-topbar-shortcut" id="${id}" type="button" title="${title}"${ariaLabel ? ` aria-label="${ariaLabel}"` : ''}>${label}</button>`).join('\n');
  return `
  <div class="island-aura" id="islandAura" hidden aria-hidden="true">
    <div class="island-aura-halo"><div class="island-aura-rotor"><div class="island-aura-spinner"></div></div></div>
    <div class="island-aura-glow"></div>
  </div>
  <div class="console${layoutClass}${compactClass}" id="console" data-layout="${layout}" data-aether-theme="${themeId}" data-theme="light" data-aura="default"${hidden}>
    <button class="menu-backdrop" id="menuBackdrop" type="button" tabindex="-1" aria-label="关闭菜单"></button>
    <aside class="rail" id="toolMenu" aria-label="任务菜单">
      <button class="brand" id="homeBtn" type="button" title="${brand.title}" aria-label="${brand.title}">
        <span class="brand-mark">${icon('logo')}</span>
        <span class="brand-text">
          <span class="brand-eyebrow">${brand.eyebrow}</span>
          <span class="brand-name">${brand.name}</span>
        </span>
      </button>
      <nav class="nav" id="nav"></nav>
      <div class="rail-foot">
        <div class="rail-status"><span class="dot-live"></span><span>${statusText}</span></div>
        <div class="rail-credit">Built by <b>${author}</b><br>${brand.credit || `${themeLabel} · v${version}`}</div>
      </div>
    </aside>
    <header class="topbar" id="topbar">
      <div class="top-left">
        <button class="menu-toggle" id="menuToggle" type="button" aria-label="打开任务菜单" aria-expanded="false" aria-controls="toolMenu"><span></span><span></span><span></span></button>
        <div class="island-status-slot">
          <span class="run-pill" id="runPill" role="status" aria-live="polite"><span class="pill-dot"></span><span id="runPillText">空闲</span></span>
          <div class="island-progress" id="islandProgress" hidden title="当前任务进度">
            <svg class="island-ring" viewBox="0 0 28 28" aria-hidden="true">
              <defs>
                <linearGradient id="${islandGradientId}" x1="0%" y1="0%" x2="100%" y2="100%">
${islandStops}
                </linearGradient>
              </defs>
              <circle class="island-track" cx="14" cy="14" r="11"></circle>
              <circle class="island-fill" id="islandProgArc" cx="14" cy="14" r="11"></circle>
            </svg>
            <span class="island-pct" id="islandProgText">0%</span>
          </div>
        </div>
        <span class="crumb" id="crumb">总览</span>
        <span class="dot-sep"></span>
        <span class="page-state" id="pageState">正在识别页面</span>
      </div>
      <div class="top-right">
        <div class="top-shortcuts">${shortcutsHtml}</div>
        <div class="top-controls">
          <button class="aether-win-btn" id="themeBtn" title="切换主题">${icon('moon')}</button>
          <button class="aether-win-btn" id="minBtn" title="最小化">${icon('minus')}</button>
          <button class="aether-win-btn" id="layoutBtn" title="切换小布局" aria-label="切换小布局">${icon('layers')}</button>
          <button class="aether-win-btn close" id="closeBtn" title="关闭到悬浮球">${icon('close')}</button>
        </div>
      </div>
    </header>
    <div class="content-stage" aria-hidden="true"></div>
    <main class="content" id="content"></main>
    <div class="content-scrollbar" id="contentScrollbar" hidden aria-hidden="true"><div class="content-scrollbar-thumb" id="contentScrollbarThumb"></div></div>
    <div class="module-float" id="moduleFloat">
    <div class="floating-actions" id="floatingActions" title="拖动移动操作区" hidden>
      <button class="to-top" id="toTop" type="button" title="回到顶部">${icon('chevron', 'up')}<span>${floating.toTop}</span></button>
      <button class="aether-btn" id="floatingResume" type="button" hidden>${icon('rotate')} ${floating.resume}</button>
      <button class="aether-btn danger stop-task" id="floatingPause" type="button" hidden>${icon('pause')} ${floating.pause}</button>
    </div>
    </div>
    <div class="resize-side" id="resizeSide" title="左右拖动切换大、中、小布局"></div>
    <div class="resize-left" id="resizeLeft" title="左右拖动切换大、中、小布局"></div>
    <div class="resize-top" id="resizeTop" title="上下拖动调整窗口高度"></div>
    <div class="resize-bottom" id="resizeBottom" title="上下拖动调整窗口高度"></div>
    <div class="resize" id="resize" title="左右切换布局，上下调整高度"></div>
    <div class="resize resize-top-left" id="resizeTopLeft" title="左上角拖动调整窗口大小"></div>
    <div class="resize resize-top-right" id="resizeTopRight" title="右上角拖动调整窗口大小"></div>
    <div class="resize resize-bottom-left" id="resizeBottomLeft" title="左下角拖动调整窗口大小"></div>
    <button class="home-bar" id="homeBar" type="button" aria-label="回到灵动岛"><span></span></button>
  </div>
  <button class="ball" id="ball" hidden title="${ball.title}" aria-label="${ball.title}">
    <span class="ball-aura" aria-hidden="true"><span class="ball-aura-spinner"></span></span>
    <svg class="ball-ring" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="${ballGradientId}" x1="0%" y1="0%" x2="100%" y2="100%">
${ballStops}
        </linearGradient>
      </defs>
      <circle class="track" cx="32" cy="32" r="28"></circle>
      <circle class="prog" id="ballProg" cx="32" cy="32" r="28"></circle>
    </svg>
    <span class="ball-spark">${icon('logo')}</span>
    <span class="ball-label">${ball.label}</span>
    <span class="ball-dot"></span>
  </button>
  <div class="aether-toasts" id="toasts"></div>
`;
}

/** Element ids the docked shell promises to the host. */
const DOCKED_SHELL_REFS = Object.freeze({
  consoleEl: 'console',
  navEl: 'nav',
  contentEl: 'content',
  topbarEl: 'topbar',
  crumbEl: 'crumb',
  pageStateEl: 'pageState',
  runPillEl: 'runPill',
  runPillTextEl: 'runPillText',
  islandAuraEl: 'islandAura',
  islandProgressEl: 'islandProgress',
  islandProgArcEl: 'islandProgArc',
  islandProgTextEl: 'islandProgText',
  ballEl: 'ball'
});

/**
 * Render the docked shell into a shadow root and return its element refs.
 * The optional `style` is injected ahead of the markup, preserving host CSS.
 */
function mountDockedShell(shadow, { style = '', refs = DOCKED_SHELL_REFS, ...options } = {}) {
  shadow.innerHTML = (style ? `<style>${style}</style>` : '') + renderDockedShell(options);
  const elements = {};
  for (const [key, id] of Object.entries(refs)) elements[key] = shadow.getElementById(id);
  return elements;
}
// --- src/shell/home-bar.js ---
/**
 * Aether UI · Bottom home-bar gesture (iOS style)
 *
 * Tap collapses, dragging follows the finger but never above the content
 * stage's bottom edge; reaching that edge collapses immediately.
 */
function installHomeBarGesture({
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
function createLayoutCycler({ getLayout, setLayout, order = ['small', 'medium', 'large'] }) {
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
function installTitleLayoutCycle({ element, cycler, shouldIgnore = () => false }) {
  const onDoubleClick = (event) => {
    if (event.button !== 0 || event.target.closest?.('button') || shouldIgnore()) return;
    event.preventDefault();
    cycler.next();
  };
  element.addEventListener('dblclick', onDoubleClick);
  return { destroy() { element.removeEventListener('dblclick', onDoubleClick); } };
}
return {renderDockedShell, mountDockedShell, DOCKED_SHELL_REFS, installHomeBarGesture, createLayoutCycler, installTitleLayoutCycle};
})();

const AetherDrag = (() => {
const {computeDragPosition} = AetherGeometry;
// --- src/shell/window-drag.js ---
/**
 * Aether UI · Window drag controller
 *
 * Moves a host window by its titlebar, clamped by computeDragPosition.
 * Hosts keep their own state/geometry side effects through callbacks.
 */

function installWindowDrag({ consoleEl, handleEl, getState = () => ({}), onMove, onEnd }) {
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
return {installWindowDrag, computeDragPosition};
})();

const AetherResize = (() => {
const {computeResizeGeometry, resolveResizeLayout, computeResizeMaxWidth, computeResizeMaxHeight} = AetherGeometry;
// --- src/shell/window-resize.js ---
/**
 * Aether UI · Window resize controller
 *
 * Owns the eight resize handles, the live width/height preview, layout tier
 * hysteresis and the double-click edge shortcuts. Host state stays in the
 * objects/callbacks passed in, so Console keeps its own uiState and effects.
 */

function installWindowResize({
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
return {installWindowResize, resolveResizeLayout, computeResizeMaxWidth, computeResizeMaxHeight};
})();

const AetherMorph = (() => {
// --- src/shell/docked-island.js ---
/**
 * Aether UI · Docked island morph (window ↔ Dynamic Island)
 *
 * The exact two-stage tuck/bloom Console uses. Hosts pass their element,
 * state accessor and side-effect callbacks; the controller owns the morph
 * shell, its keyframes and the cancel/finish bookkeeping.
 */

function createDockedIslandMorph({
  consoleEl,
  shadow,
  getState,
  setMinimized,
  applyGeometry = () => {},
  syncResponsiveLayout = () => {},
  syncWindowAura = () => {},
  scheduleDockSync = () => {}
}) {
  let islandMorphState = null;

  function cancel() {
    if (!islandMorphState) return;
    const state = islandMorphState;
    islandMorphState = null;
    state.pressAnim?.cancel();
    state.shellAnim?.cancel();
    state.fadeAnim?.cancel();
    state.shell?.remove();
    consoleEl.classList.remove('island-morphing', 'island-breathing');
    consoleEl.style.removeProperty('opacity');
    consoleEl.style.removeProperty('scale');
    syncWindowAura();
  }

  function animateMinimized(minimized, opts) {
    const target = !!minimized;
    const state = getState();
    cancel();
    if (target === !!state.minimized) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !state.open || !consoleEl.animate) {
      setMinimized(target);
      if (!target) { applyGeometry(); syncResponsiveLayout(); }
      syncWindowAura();
      return;
    }
    const startMorph = (overrideFromRect) => {
      const fromRect = overrideFromRect || consoleEl.getBoundingClientRect();
      const fromR = parseFloat(getComputedStyle(consoleEl).borderRadius) || (state.minimized ? 27 : 24);
      setMinimized(target);
      if (!target) {
        applyGeometry();
        syncResponsiveLayout();
      }
      const toRect = consoleEl.getBoundingClientRect();
      const toR = parseFloat(getComputedStyle(consoleEl).borderRadius) || (target ? 27 : 24);
      if (!fromRect.width || !fromRect.height || !toRect.width || !toRect.height) {
        syncWindowAura();
        scheduleDockSync();
        return;
      }
      const shell = document.createElement('div');
      shell.className = 'island-morph-shell';
      shell.setAttribute('data-aura', consoleEl.getAttribute('data-aura') || 'default');
      shell.dataset.theme = consoleEl.dataset.theme || state.theme || 'light';
      shadow.append(shell);
      consoleEl.classList.add('island-morphing');
      syncWindowAura();
      consoleEl.style.opacity = '0';
      let frames, totalDuration, handoffAt;
      if (target) {
        const compactW = Math.round(Math.min(188, Math.max(120, toRect.width * 0.42)));
        const compactH = Math.min(44, toRect.height);
        const compactRect = {
          left: toRect.left + (toRect.width - compactW) / 2,
          top: toRect.top + (toRect.height - compactH) / 2,
          width: compactW,
          height: compactH,
          r: compactH / 2
        };
        const tuckSteps = 12;
        const bloom = sampleIslandSpring(340, 24, 22);
        const tuckMs = 190;
        totalDuration = tuckMs + bloom.duration;
        const split = tuckMs / totalDuration;
        handoffAt = split + (1 - split) * 0.78;
        frames = [];
        for (let i = 0; i <= tuckSteps; i++) {
          const u = i / tuckSteps;
          const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
          frames.push({
            offset: Number((u * split).toFixed(4)),
            left: (fromRect.left + (compactRect.left - fromRect.left) * e).toFixed(2) + 'px',
            top: (fromRect.top + (compactRect.top - fromRect.top) * e).toFixed(2) + 'px',
            width: Math.max(48, fromRect.width + (compactRect.width - fromRect.width) * e).toFixed(2) + 'px',
            height: Math.max(40, fromRect.height + (compactRect.height - fromRect.height) * e).toFixed(2) + 'px',
            borderRadius: Math.max(0, fromR + (compactRect.r - fromR) * e).toFixed(2) + 'px',
            opacity: 1
          });
        }
        for (let i = 1; i < bloom.values.length; i++) {
          const u = i / (bloom.values.length - 1);
          const t = split + u * (1 - split);
          const p = t >= handoffAt ? 1 : bloom.values[i];
          const w = Math.max(48, compactRect.width + (toRect.width - compactRect.width) * p);
          const h = Math.max(40, compactRect.height + (toRect.height - compactRect.height) * p);
          const l = toRect.left + (toRect.width - w) / 2;
          const top = toRect.top + (toRect.height - h) / 2;
          const r = Math.max(0, compactRect.r + (toR - compactRect.r) * p);
          const opacity = t >= handoffAt ? Math.max(0, 1 - (t - handoffAt) / (1 - handoffAt)) : 1;
          frames.push({
            offset: Number(t.toFixed(4)),
            left: l.toFixed(2) + 'px',
            top: top.toFixed(2) + 'px',
            width: w.toFixed(2) + 'px',
            height: h.toFixed(2) + 'px',
            borderRadius: r.toFixed(2) + 'px',
            opacity
          });
        }
      } else {
        const spring = sampleIslandSpring(320, 28, 28);
        totalDuration = spring.duration;
        handoffAt = 0.78;
        frames = spring.values.map((p, idx) => {
          const t = idx / (spring.values.length - 1);
          const settled = t >= handoffAt ? 1 : p;
          const w = Math.max(48, fromRect.width + (toRect.width - fromRect.width) * settled);
          const h = Math.max(44, fromRect.height + (toRect.height - fromRect.height) * settled);
          const l = fromRect.left + (toRect.left - fromRect.left) * settled;
          const top = fromRect.top + (toRect.top - fromRect.top) * settled;
          const r = Math.max(0, fromR + (toR - fromR) * settled);
          const opacity = t >= handoffAt ? Math.max(0, 1 - (t - handoffAt) / (1 - handoffAt)) : 1;
          return {
            left: l.toFixed(2) + 'px',
            top: top.toFixed(2) + 'px',
            width: w.toFixed(2) + 'px',
            height: h.toFixed(2) + 'px',
            borderRadius: r.toFixed(2) + 'px',
            opacity
          };
        });
      }
      const shellAnim = shell.animate(frames, { duration: totalDuration, easing: 'linear', fill: 'forwards' });
      const fadeDelay = Math.round(totalDuration * handoffAt);
      const fadeDuration = Math.max(75, totalDuration - fadeDelay);
      const fadeAnim = consoleEl.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: fadeDuration, delay: fadeDelay, easing: 'ease-out', fill: 'forwards' }
      );
      const morph = { shell, shellAnim, fadeAnim };
      islandMorphState = morph;
      const finish = () => {
        if (islandMorphState !== morph) return;
        cancel();
        if (!getState().minimized) syncResponsiveLayout();
        scheduleDockSync();
      };
      shellAnim.onfinish = finish;
      shellAnim.oncancel = finish;
    };
    if (!target && opts && opts.pressFeedback) {
      const press = {};
      islandMorphState = press;
      consoleEl.classList.add('island-morphing');
      const pressAnim = consoleEl.animate(
        [{ scale: '1' }, { scale: '0.955' }],
        { duration: 90, easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)', fill: 'forwards' }
      );
      press.pressAnim = pressAnim;
      pressAnim.onfinish = () => {
        if (islandMorphState !== press) return;
        const pressedRect = consoleEl.getBoundingClientRect();
        pressAnim.cancel();
        consoleEl.classList.remove('island-morphing');
        islandMorphState = null;
        startMorph(pressedRect);
      };
      return;
    }
    startMorph(opts && opts.fromRect);
  }

  return { animateMinimized, cancel };
}

const ISLAND_INTERACTIVE_SELECTOR = 'button, [role="button"], input, select, textarea, a';

/**
 * Shared Dynamic Island press-in & release-to-restore gesture.
 * Pressing on the blank (non-button) area of the minimized island depresses it
 * immediately; releasing while inside seamlessly hands the depressed rect off
 * to the window-restore spring morph.
 */
function installIslandRestoreGesture({
  consoleEl,
  topbarEl = null,
  isMinimized = () => consoleEl.classList.contains('minimized'),
  onRestore = () => {},
  interactiveSelector = ISLAND_INTERACTIVE_SELECTOR,
  pressScale = 0.955
} = {}) {
  if (!consoleEl) return () => {};
  const abort = new AbortController();
  const { signal } = abort;
  let active = null;
  let pressAnim = null;
  let suppressClickUntil = 0;

  const isBlankIslandTarget = (event) => {
    const path = typeof event.composedPath === 'function' ? event.composedPath() : [event.target];
    if (topbarEl && !path.includes(topbarEl)) return false;
    return !path.some(node => node && typeof node.matches === 'function' && node.matches(interactiveSelector));
  };

  const clearPressAnim = () => {
    if (!pressAnim) return;
    pressAnim.onfinish = null;
    pressAnim.oncancel = null;
    pressAnim.cancel();
    pressAnim = null;
  };

  const springBack = () => {
    const reduced = typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof consoleEl.animate !== 'function') {
      clearPressAnim();
      consoleEl.style.removeProperty('scale');
      return;
    }
    const currentScale = getComputedStyle(consoleEl).scale;
    const fromScale = currentScale && currentScale !== 'none' ? currentScale : String(pressScale);
    clearPressAnim();
    const anim = consoleEl.animate(
      [{ scale: fromScale }, { scale: '1' }],
      { duration: 180, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
    pressAnim = anim;
    const done = () => {
      if (pressAnim === anim) pressAnim = null;
    };
    anim.onfinish = done;
    anim.oncancel = done;
  };

  const pointInside = (clientX, clientY) => {
    const r = consoleEl.getBoundingClientRect();
    return clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom;
  };

  const releaseToIdle = () => {
    if (!active) return;
    active = null;
    springBack();
  };

  consoleEl.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.isPrimary === false) return;
    if (!isMinimized() || consoleEl.classList.contains('island-morphing')) return;
    if (!isBlankIslandTarget(e)) return;
    clearPressAnim();
    active = { pointerId: e.pointerId, inside: true };
    const reduced = typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && typeof consoleEl.animate === 'function') {
      pressAnim = consoleEl.animate(
        [{ scale: '1' }, { scale: String(pressScale) }],
        { duration: 90, easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)', fill: 'forwards' }
      );
    }
  }, { signal });

  window.addEventListener('pointermove', (e) => {
    if (!active || e.pointerId !== active.pointerId) return;
    if (!isMinimized() || consoleEl.classList.contains('island-morphing')) {
      releaseToIdle();
      return;
    }
    const inside = pointInside(e.clientX, e.clientY);
    if (inside !== active.inside) {
      active.inside = inside;
      const reduced = typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (!inside) {
        springBack();
      } else if (!reduced && typeof consoleEl.animate === 'function') {
        const currentScale = getComputedStyle(consoleEl).scale;
        const fromScale = currentScale && currentScale !== 'none' ? currentScale : '1';
        clearPressAnim();
        pressAnim = consoleEl.animate(
          [{ scale: fromScale }, { scale: String(pressScale) }],
          { duration: 90, easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)', fill: 'forwards' }
        );
      }
    }
  }, { signal, passive: true });

  window.addEventListener('pointerup', (e) => {
    if (!active || e.pointerId !== active.pointerId) return;
    const shouldRestore = active.inside && isMinimized() && !consoleEl.classList.contains('island-morphing');
    active = null;
    if (!shouldRestore) {
      springBack();
      return;
    }
    const fromRect = consoleEl.getBoundingClientRect();
    clearPressAnim();
    consoleEl.style.removeProperty('scale');
    suppressClickUntil = performance.now() + 400;
    onRestore({ fromRect });
  }, { signal });

  window.addEventListener('pointercancel', (e) => {
    if (active && e.pointerId === active.pointerId) releaseToIdle();
  }, { signal });

  window.addEventListener('blur', releaseToIdle, { signal });

  consoleEl.addEventListener('click', (e) => {
    if (performance.now() < suppressClickUntil) return;
    if (!isMinimized() || consoleEl.classList.contains('island-morphing')) return;
    if (!isBlankIslandTarget(e)) return;
    e.preventDefault();
    onRestore({ pressFeedback: true });
  }, { signal });

  return () => {
    clearPressAnim();
    active = null;
    abort.abort();
  };
}
return {createDockedIslandMorph, installIslandRestoreGesture};
})();

const AetherBall = (() => {
const {computeBallTransitionFrames} = AetherGeometry;
// --- src/shell/docked-ball.js ---
/**
 * Aether UI · Docked window ↔ floating-ball flight
 *
 * Two-track morph: the window shrinks into the ball centre while the ball
 * reveals itself, and the reverse on open. Hosts provide state and side effects.
 */

function createDockedBallFlight({
  consoleEl,
  ballEl,
  islandAuraEl,
  shadow,
  getState,
  setOpen,
  setMenuOpen = () => {},
  applyBallPosition = () => {},
  cancelAuraFade = () => {}
}) {
  let windowToBallAnimation;
  let ballRevealAnimation;
  let windowAuraMotion;
  let closingToBall = false;

  const framesFor = (frame, ball) => computeBallTransitionFrames({
    frame,
    ball,
    minimized: !!getState().minimized,
    borderRadius: getComputedStyle(consoleEl).borderRadius
  });

  function animate(open) {
    const state = getState();
    const wasClosing = closingToBall;
    if (open === state.open && !wasClosing) return;
    const closeBtn = shadow.getElementById('closeBtn');
    const moveFocus = (open ? ballEl : consoleEl).contains(shadow.activeElement);
    windowAuraMotion?.cancel();
    windowAuraMotion = undefined;
    windowToBallAnimation?.cancel();
    ballRevealAnimation?.cancel();
    windowToBallAnimation = undefined;
    closingToBall = false;

    const finish = () => {
      consoleEl.inert = false;
      setOpen(open);
      if (moveFocus) (open ? closeBtn : ballEl)?.focus({ preventScroll: true });
    };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!consoleEl.animate || reduced || (open && wasClosing)) {
      finish();
      return;
    }

    if (!open) setMenuOpen(false);
    ballEl.hidden = false;
    applyBallPosition(getState().ballPosition);
    const ball = ballEl.getBoundingClientRect();
    if (open) setOpen(true);
    const frame = consoleEl.getBoundingClientRect();
    if (!frame.width || !frame.height || !ball.width || !ball.height) {
      finish();
      return;
    }

    const frames = framesFor(frame, ball);
    if (open) {
      frames.reverse();
      frames[0].opacity = 1;
    } else {
      ballRevealAnimation = ballEl.animate([
        { opacity: 0, scale: .82 },
        { opacity: 0, scale: .82, offset: .5 },
        { opacity: 1, scale: 1.1, offset: .84 },
        { opacity: 1, scale: 1 }
      ], { duration: 460 });
    }
    consoleEl.inert = true;
    closingToBall = !open;
    const timing = {
      duration: 420,
      easing: open ? 'cubic-bezier(.22, .72, .28, 1)' : 'cubic-bezier(.45, .02, .32, 1)',
      fill: 'forwards'
    };
    // The aura is a fixed sibling, not a child of the transforming window.
    if (!islandAuraEl.hidden && islandAuraEl.animate) {
      const auraOpacity = Number(getComputedStyle(islandAuraEl).opacity ?? 1);
      cancelAuraFade();
      const auraFrames = framesFor(frame, ball).map((key, index) => ({
        ...key,
        transform: key.transform.replace('translateX(-50%) ', ''),
        opacity: index === 0 ? (open ? 1 : auraOpacity) : 0
      }));
      if (open) auraFrames.reverse();
      windowAuraMotion = islandAuraEl.animate(auraFrames, timing);
    }
    const animation = consoleEl.animate(frames, timing);
    windowToBallAnimation = animation;
    animation.onfinish = () => {
      if (windowToBallAnimation !== animation) return;
      windowToBallAnimation = undefined;
      closingToBall = false;
      animation.cancel();
      windowAuraMotion?.cancel();
      windowAuraMotion = undefined;
      finish();
    };
  }

  return {
    animate,
    isClosing: () => closingToBall,
    isHandoff: () => !!windowToBallAnimation
  };
}
return {createDockedBallFlight};
})();

const AetherSelects = (() => {
// --- src/shell/decoupled-selects.js ---
/**
 * Aether UI · Decoupled select enhancement
 *
 * Hides native selects inside a console scope and renders an accessible
 * trigger + popover list. Shared by createAetherConsole and docked hosts.
 */

function installDecoupledSelects(root, { scopeSelector = '.aether-console, .console' } = {}) {
  if (!root || typeof root.querySelectorAll !== 'function') return { scan() {}, destroy() {} };
  const enhanceSelect = (select) => {
    if (!select || select.dataset.aetherEnhanced || !select.closest(scopeSelector)) return;
    select.dataset.aetherEnhanced = '1';
    select.style.display = 'none';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'aether-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    const labelSpan = document.createElement('span');
    labelSpan.className = 'aether-select-label';
    const caret = document.createElement('span');
    caret.className = 'aether-select-caret';
    caret.setAttribute('aria-hidden', 'true');
    trigger.append(labelSpan, caret);
    const popover = document.createElement('div');
    popover.className = 'aether-select-popover';
    popover.setAttribute('role', 'listbox');
    popover.hidden = true;
    if (typeof popover.showPopover === 'function') popover.popover = 'manual';
    select.after(trigger, popover);

    let closeTimer = null;
    const syncLabel = () => {
      const opt = select.selectedOptions?.[0] || select.options?.[select.selectedIndex] || select.options?.[0];
      labelSpan.textContent = opt ? opt.textContent : '';
      trigger.disabled = select.disabled;
      trigger.hidden = select.hidden;
    };
    const positionPopover = () => {
      if (popover.hidden) return;
      const r = trigger.getBoundingClientRect();
      const rawWidth = trigger.offsetWidth || r.width;
      const width = Math.min(Math.round(rawWidth), window.innerWidth - 16);
      const unscaledLeft = r.left - (rawWidth - r.width) / 2;
      popover.style.boxSizing = 'border-box';
      popover.style.width = width + 'px';
      popover.style.minWidth = width + 'px';
      popover.style.maxWidth = Math.max(width, Math.min(360, window.innerWidth - 16)) + 'px';
      const h = Math.min(popover.scrollHeight + 12, 260);
      const left = Math.max(8, Math.min(Math.round(unscaledLeft), window.innerWidth - width - 8));
      let top = r.bottom + 5;
      if (top + h > window.innerHeight - 8) {
        const above = r.top - h - 5;
        top = above >= 8 ? above : Math.max(8, window.innerHeight - h - 8);
      }
      popover.style.left = left + 'px';
      popover.style.top = top + 'px';
    };
    const close = () => {
      clearTimeout(closeTimer);
      if (popover.hidden) return;
      popover.hidden = true;
      if (typeof popover.hidePopover === 'function') { try { popover.hidePopover(); } catch {} }
      trigger.setAttribute('aria-expanded', 'false');
    };
    const scheduleClose = () => { clearTimeout(closeTimer); closeTimer = setTimeout(close, 180); };
    const open = () => {
      if (trigger.disabled) return;
      clearTimeout(closeTimer);
      for (const other of root.querySelectorAll('.aether-select-popover:not([hidden])')) {
        if (other !== popover) other._aetherClose?.();
      }
      popover.replaceChildren();
      Array.from(select.options).forEach((opt) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'aether-select-option';
        item.setAttribute('role', 'option');
        item.disabled = opt.disabled;
        const selected = opt.value === select.value;
        item.setAttribute('aria-selected', String(selected));
        item.innerHTML = `<span></span><span class="aether-select-check" aria-hidden="true">${selected ? '✓' : ''}</span>`;
        item.firstElementChild.textContent = opt.textContent;
        item.onclick = () => {
          if (opt.disabled) return;
          if (select.value !== opt.value) {
            select.value = opt.value;
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
          }
          syncLabel();
          close();
        };
        popover.append(item);
      });
      popover.hidden = false;
      if (typeof popover.showPopover === 'function') { try { popover.showPopover(); } catch {} }
      trigger.setAttribute('aria-expanded', 'true');
      positionPopover();
      const active = popover.querySelector('[aria-selected="true"]');
      if (active) active.scrollIntoView({ block: 'nearest' });
    };
    popover._aetherClose = close;
    trigger.onclick = () => { if (popover.hidden) open(); else close(); };
    trigger.onpointerenter = () => clearTimeout(closeTimer);
    trigger.onpointerleave = scheduleClose;
    popover.onpointerenter = () => clearTimeout(closeTimer);
    popover.onpointerleave = scheduleClose;
    select.addEventListener('change', syncLabel);
    new MutationObserver(syncLabel).observe(select, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'hidden'] });
    syncLabel();
  };
  const scan = (node = root) => {
    node.querySelectorAll?.('select:not([data-aether-enhanced])').forEach(enhanceSelect);
  };
  scan();
  const observer = new MutationObserver(() => scan());
  observer.observe(root, { childList: true, subtree: true });
  return { scan, destroy() { observer.disconnect(); } };
}
return {installDecoupledSelects};
})();

const AetherNav = (() => {
// --- src/shell/nav-slider.js ---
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

const AetherLogDock = (() => {
// --- src/shell/log-dock.js ---
/**
 * Aether UI · Log dock
 *
 * Compact live-log panel: title + hint header, timestamp-trimmed lines and
 * relative scroll sync. Hosts can override the class names/ids so existing
 * markup keeps its own skin.
 */

function createLogDock(container, source, {
  title = '运行日志',
  hint = '实时同步',
  initialVisible = true,
  stripTimestamps = true,
  id = '',
  linesId = '',
  classes = { panel: 'aether-log-dock', head: 'aether-log-dock-head', lines: 'aether-log-dock-lines' }
} = {}) {
  const section = document.createElement('section');
  section.className = classes.panel;
  if (id) section.id = id;
  section.hidden = !initialVisible;
  section.setAttribute('aria-label', title);
  const head = document.createElement('div');
  head.className = classes.head;
  const titleEl = document.createElement('span');
  titleEl.textContent = title;
  const hintEl = document.createElement('span');
  hintEl.textContent = hint;
  head.append(titleEl, hintEl);
  const log = document.createElement('pre');
  log.className = classes.lines;
  if (linesId) log.id = linesId;
  log.tabIndex = 0;
  log.setAttribute('aria-label', title);
  section.append(head, log);
  container.append(section);

  let frame = 0, disposed = false, lastText = null, currentSource = null;
  const clean = (text) => stripTimestamps
    ? String(text || '').replace(/^\s*\[?\d{1,2}:\d{2}:\d{2}\]?\s*/gm, '')
    : String(text || '');
  const sync = () => {
    frame = 0;
    if (disposed || section.hidden || !currentSource) return;
    const next = clean(currentSource.textContent);
    const atBottom = currentSource.scrollHeight - currentSource.clientHeight - currentSource.scrollTop <= 16;
    if (next !== lastText) { log.textContent = next; lastText = next; }
    if (atBottom) log.scrollTop = log.scrollHeight;
    else syncScrollRatio(currentSource, log);
  };
  const schedule = () => { if (!frame && !section.hidden) frame = requestAnimationFrame(sync); };
  let observer = null;
  const fromSource = () => { if (!section.hidden && currentSource) syncScrollRatio(currentSource, log); };
  const fromDock = () => { if (!section.hidden && currentSource) syncScrollRatio(log, currentSource); };
  log.addEventListener('scroll', fromDock);

  const setSource = (nextSource) => {
    if (currentSource === nextSource) return;
    if (currentSource) { currentSource.removeEventListener('scroll', fromSource); observer?.disconnect(); }
    currentSource = nextSource || null;
    lastText = null;
    if (currentSource) {
      currentSource.addEventListener('scroll', fromSource);
      observer = new MutationObserver(schedule);
      observer.observe(currentSource, { childList: true, subtree: true, characterData: true });
      sync();
    }
  };
  setSource(source);

  return {
    element: section,
    setVisible(visible) {
      if (section.hidden === !visible) return;
      section.hidden = !visible;
      if (visible) schedule();
      else { cancelAnimationFrame(frame); frame = 0; }
    },
    setSource,
    destroy() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      currentSource?.removeEventListener('scroll', fromSource);
      log.removeEventListener('scroll', fromDock);
      section.remove();
    }
  };
}

/** Page-scoped overlay lifecycle. No observers or animation frames survive disposal. */
return {createLogDock};
})();

const AetherAuraDialog = (() => {
// --- src/shell/aura-dialog.js ---
/**
 * Aether UI · Aura dialog
 *
 * Upgrades any native <dialog> opened inside a host with the shared modal
 * treatment matching Aether's confirmation dialog: blurred host window
 * backdrop, rotating 4-side flowing aura halo + bottom glow, host-centred
 * positioning, and smooth enter/exit transitions.
 */
function installAuraDialogs(root, {
  selector = 'dialog',
  getAnchor = null,
  className = 'aether-aura-dialog',
  inset = 16
} = {}) {
  if (!root) return () => {};

  let observedAnchor = null;
  const syncOpenDialogs = () => {
    for (const dialog of root.querySelectorAll?.(`${selector}[open].${className}`) || []) centre(dialog);
  };
  let anchorResizeObserver = null;
  if (typeof ResizeObserver === 'function') {
    anchorResizeObserver = new ResizeObserver(syncOpenDialogs);
  }

  const centre = (dialog) => {
    const anchor = getAnchor?.();
    if (!anchor || typeof anchor.getBoundingClientRect !== 'function') return;
    if (anchorResizeObserver && anchor !== observedAnchor) {
      if (observedAnchor) anchorResizeObserver.unobserve(observedAnchor);
      observedAnchor = anchor;
      anchorResizeObserver.observe(anchor);
    }
    const rect = anchor.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const radius = window.getComputedStyle?.(anchor)?.borderRadius || '24px';
    const pad = Math.max(0, Number(inset) || 0);
    const maxWidth = Math.max(0, Math.floor(rect.width - pad * 2));
    const maxHeight = Math.max(0, Math.floor(rect.height - pad * 2));
    dialog.style.left = `${rect.left + rect.width / 2}px`;
    dialog.style.top = `${rect.top + rect.height / 2}px`;
    dialog.style.setProperty('--aether-aura-max-width', `${maxWidth}px`);
    dialog.style.setProperty('--aether-aura-max-height', `${maxHeight}px`);
    dialog.style.setProperty('--aether-aura-mask',
      `inset(${rect.top}px ${window.innerWidth - rect.right}px ${window.innerHeight - rect.bottom}px ${rect.left}px round ${radius})`);
  };

  const enhance = (dialog) => {
    if (!(dialog instanceof HTMLElement) || !dialog.matches?.(selector)) return;
    if (dialog.dataset.aetherAura === '1') { centre(dialog); return; }
    dialog.dataset.aetherAura = '1';
    dialog.classList.add(className);
    const aura = document.createElement('div');
    aura.className = 'aether-aura-dialog-aura';
    aura.setAttribute('aria-hidden', 'true');
    aura.innerHTML = '<div class="aether-aura-dialog-halo"><div class="aether-aura-dialog-spinner"></div></div><div class="aether-aura-dialog-glow"></div>';
    const surface = document.createElement('div');
    surface.className = 'aether-aura-dialog-surface';
    surface.setAttribute('aria-hidden', 'true');
    dialog.prepend(aura, surface);
    centre(dialog);
  };

  const onToggle = (event) => {
    const dialog = event.target;
    if (dialog?.open) enhance(dialog);
  };
  const onResize = syncOpenDialogs;

  root.addEventListener?.('toggle', onToggle, true);
  window.addEventListener('resize', onResize);

  let observer = null;
  if (typeof MutationObserver === 'function' && root instanceof Node) {
    observer = new MutationObserver((records) => {
      for (const rec of records) {
        if (rec.type === 'attributes' && rec.attributeName === 'open' && rec.target?.open) {
          enhance(rec.target);
        }
      }
    });
    observer.observe(root, { attributes: true, attributeFilter: ['open'], subtree: true });
  }

  for (const dialog of root.querySelectorAll?.(`${selector}[open]`) || []) enhance(dialog);

  return () => {
    root.removeEventListener?.('toggle', onToggle, true);
    window.removeEventListener('resize', onResize);
    observer?.disconnect();
    anchorResizeObserver?.disconnect();
  };
}
return {installAuraDialogs};
})();

const AetherWidgets = (() => {
// --- src/components/widgets.js ---
/** Generic Aether widgets; no merchant or storage dependencies. */
/** Prefix height index: logarithmic offset lookup and row resize. */
class QueueHeightIndex {
  constructor(values){this.values=values;this.tree=new Float64Array(values.length+1);for(let i=1;i<=values.length;i++){this.tree[i]+=values[i-1];const parent=i+(i&-i);if(parent<=values.length)this.tree[parent]+=this.tree[i];}}
  prefix(count){let sum=0;for(let i=count;i>0;i-=i&-i)sum+=this.tree[i];return sum;}
  set(index,value){const delta=value-this.values[index];if(!delta)return;this.values[index]=value;for(let i=index+1;i<this.tree.length;i+=i&-i)this.tree[i]+=delta;}
  at(offset){let i=0,sum=0,step=1;while(step*2<this.tree.length)step*=2;for(;step;step=Math.floor(step/2)){const next=i+step;if(next<this.tree.length&&sum+this.tree[next]<=offset){i=next;sum+=this.tree[next];}}return Math.min(i,Math.max(0,this.values.length-1));}
}
function createVirtualQueue(container, {
  rowHeight=36, estimatedRowHeight=48, threshold=100, overscan=6,
  key=item=>item.id, render=(row,item)=>{row.textContent=String(item.label??item.id);}
}={}) {
  let items=[], rows=new Map(), indices=new Map(), frame=0, disposed=false;
  const auto=rowHeight==='auto',variable=auto||typeof rowHeight==='function';
  const validHeight=value=>Number.isFinite(value)&&value>0?value:48;
  const fixed=validHeight(rowHeight),estimate=validHeight(estimatedRowHeight);
  const heightOf=(item)=>auto?estimate:validHeight(typeof rowHeight==='function'?rowHeight(item):rowHeight);
  let heights=new QueueHeightIndex([]);
  const top=document.createElement('div'), bottom=document.createElement('div');
  top.setAttribute('aria-hidden','true'); bottom.setAttribute('aria-hidden','true');
  container.classList.add('aether-virtual-queue');container.replaceChildren(top,bottom);
  const offset=index=>variable?heights.prefix(index):index*fixed;
  const indexAt=value=>variable?heights.at(value):Math.min(Math.max(0,items.length-1),Math.floor(value/fixed));
  const rowIds=new WeakMap();
  const schedule=()=>{if(!frame&&!disposed)frame=requestAnimationFrame(sync);};
  const measure=auto&&typeof ResizeObserver==='function'?new ResizeObserver(entries=>{
    if(disposed||!items.length)return;
    const anchor=indexAt(container.scrollTop),inset=container.scrollTop-offset(anchor);
    let changed=false;
    for(const entry of entries){
      const id=rowIds.get(entry.target),index=indices.get(id);
      if(index===undefined||rows.get(id)?.row!==entry.target)continue;
      const actual=entry.borderBoxSize?.[0]?.blockSize??entry.target.getBoundingClientRect().height;
      if(actual>0&&Math.abs(actual-heights.values[index])>.5){heights.set(index,actual);changed=true;}
    }
    if(changed){const next=offset(anchor)+Math.min(inset,Math.max(0,heights.values[anchor]-1));sync();container.scrollTop=next;schedule();}
  }):null;
  function sync(){
    if(frame){cancelAnimationFrame(frame);frame=0;}if(disposed)return;
    const virtual=items.length>threshold;
    const start=virtual?Math.max(0,indexAt(container.scrollTop)-overscan):0;
    const end=virtual?Math.min(items.length,indexAt(container.scrollTop+(container.clientHeight||180))+1+overscan):items.length;
    const keep=new Set();let cursor=top;
    for(let i=start;i<end;i++){
      const item=items[i],id=key(item);keep.add(id);let entry=rows.get(id);
      if(!entry){const row=document.createElement('div');row.className='aether-queue-row';entry={row};rows.set(id,entry);rowIds.set(row,id);if(auto){row.style.height='auto';row.style.minHeight='1px';row.classList.add('aether-queue-row-auto');measure?.observe(row);}}
      if(!auto)entry.row.style.height=(variable?heights.values[i]:fixed)+'px';
      if(entry.item!==item){render(entry.row,item);entry.item=item;}
      if(cursor.nextSibling!==entry.row)cursor.after(entry.row);cursor=entry.row;
    }
    for(const [id,entry] of rows)if(!keep.has(id)){measure?.unobserve(entry.row);entry.row.remove();rows.delete(id);}
    top.style.height=offset(start)+'px';bottom.style.height=(offset(items.length)-offset(end))+'px';
  }
  container.addEventListener('scroll',schedule,{passive:true});
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null;observer?.observe(container);
  return {
    setItems(next){if(disposed)return;const oldIndices=indices,oldHeights=heights;items=[...next];indices=new Map(items.map((item,index)=>[key(item),index]));if(variable)heights=new QueueHeightIndex(items.map(item=>auto?(oldHeights.values[oldIndices.get(key(item))]??estimate):heightOf(item)));const wanted=Math.min(container.scrollTop,Math.max(0,offset(items.length)-container.clientHeight));sync();if(Math.abs(container.scrollTop-wanted)>.5){container.scrollTop=wanted;sync();}},
    update(id,patch){const index=indices.get(id);if(index===undefined||disposed)return;const item={...items[index],...patch},nextId=key(item);if(nextId!==id){indices.delete(id);indices.set(nextId,index);}items[index]=item;const anchor=indexAt(container.scrollTop),inset=container.scrollTop-offset(anchor);const before=offset(items.length);if(variable&&!auto)heights.set(index,heightOf(item));if(before!==offset(items.length)){sync();container.scrollTop=offset(anchor)+Math.max(0,Math.min(inset,heights.values[anchor]-1));schedule();}else if(rows.has(id)||rows.has(nextId))sync();},
    sync,get size(){return items.length;},get mounted(){return rows.size;},get totalHeight(){return offset(items.length);},
    destroy(){disposed=true;cancelAnimationFrame(frame);observer?.disconnect();measure?.disconnect();container.removeEventListener('scroll',schedule);rows.clear();indices.clear();items=[];heights=new QueueHeightIndex([]);container.replaceChildren();}
  };
}

function createIncrementalLog(container,{limit=500}={}){
  container.classList.add('aether-incremental-log');container.setAttribute('role','log');
  const follow=()=>container.scrollHeight-container.clientHeight-container.scrollTop<24;
  return {append(message,type='info'){const atBottom=follow();const row=document.createElement('div');row.className='aether-log-row';row.dataset.level=type;row.textContent=String(message);container.append(row);while(container.children.length>limit)container.firstElementChild.remove();if(atBottom)container.scrollTop=container.scrollHeight;},bottom(){container.scrollTop=container.scrollHeight;},clear(){container.replaceChildren();},destroy(){container.replaceChildren();}};
}

/** Fixed popup geometry, shared by date, time and fused date-time pickers. */
function computePopupPosition(anchor,{width,height,viewportWidth,viewportHeight,gutter=8,gap=6}){
  const w=Math.min(width,Math.max(1,viewportWidth-gutter*2));
  const below=viewportHeight-anchor.bottom-gap-gutter;
  const above=anchor.top-gap-gutter;
  const preferred=below<height&&above>below?anchor.top-gap-height:anchor.bottom+gap;
  return {width:w,left:Math.max(gutter,Math.min(anchor.left,viewportWidth-w-gutter)),top:Math.max(gutter,Math.min(preferred,viewportHeight-height-gutter))};
}
const popupRootBindings=new WeakMap();
function previewPopupPlacement(trigger,panel,estimatedHeight){
  if(!trigger.isConnected)return;
  const anchor=trigger.getBoundingClientRect();
  const below=window.innerHeight-anchor.bottom-14,above=anchor.top-14;
  panel.dataset.placement=below<estimatedHeight&&above>below?'top':'bottom';
}
function positionAnchoredPopup(trigger,panel,width){
  if(panel.hidden||!trigger.isConnected)return;
  popupRootBindings.get(panel)?.();
  const vw=window.innerWidth,vh=window.innerHeight;
  panel.style.width=Math.min(width,Math.max(1,vw-16))+'px';
  const anchor=trigger.getBoundingClientRect();
  const result=computePopupPosition(anchor,{width,height:panel.offsetHeight,viewportWidth:vw,viewportHeight:vh});
  panel.dataset.placement=result.top<anchor.top?'top':'bottom';
  panel.style.left=result.left+'px';panel.style.top=result.top+'px';
}
function trackAnchoredPopup(container,trigger,panel,position,close,signal){
  let frame=0;
  const schedule=event=>{
    if(panel.hidden||event?.composedPath?.().includes(panel)||frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;if(panel.hidden)return;
      if(!trigger.isConnected){close();return;}
      const rect=trigger.getBoundingClientRect();
      const stage=trigger.closest('.aether-content, .content');
      const bounds=stage?.getBoundingClientRect()||{top:0,left:0,right:window.innerWidth,bottom:window.innerHeight};
      if(rect.bottom<=Math.max(0,bounds.top)||rect.top>=Math.min(window.innerHeight,bounds.bottom)||rect.right<=Math.max(0,bounds.left)||rect.left>=Math.min(window.innerWidth,bounds.right)){close();return;}
      position();
    });
  };
  let root=null;
  const bindRoot=()=>{const next=container.getRootNode();if(next===root)return;root?.removeEventListener('scroll',schedule,true);root=next;root.addEventListener('scroll',schedule,{capture:true,passive:true,signal});};
  popupRootBindings.set(panel,bindRoot);bindRoot();
  window.addEventListener('scroll',schedule,{capture:true,passive:true,signal});
  window.addEventListener('resize',schedule,{signal});
  window.visualViewport?.addEventListener('resize',schedule,{signal});
  signal.addEventListener('abort',()=>{cancelAnimationFrame(frame);popupRootBindings.delete(panel);},{once:true});
}
function todayInTimeZone(timeZone){
  const opts={year:'numeric',month:'2-digit',day:'2-digit'};
  if(timeZone)opts.timeZone=timeZone;
  try{return new Intl.DateTimeFormat('sv-SE',opts).format(new Date());}
  catch{return new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
}
/** Aether calendar: Monday-first single-month and two-month range picker (inline or popup). */
function createDateRangePicker(container,{start='',end='',single=false,popup=false,min='',max='',timeZone='',onChange=()=>{}}={}){
  const abort=new AbortController(),signal=abort.signal;
  const panel=document.createElement('div'),header=document.createElement('div'),body=document.createElement('div'),result=document.createElement('div');
  const trigger=document.createElement('button');
  container.classList.add('aether-calendar');
  panel.className='aether-calendar-panel';panel.dataset.aetherNoSpring='1';header.className='aether-calendar-head';body.className='aether-calendar-body';result.className='aether-calendar-result';
  trigger.type='button';trigger.className='aether-input aether-calendar-trigger';trigger.dataset.aetherNoSpring='1';trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-expanded','false');
  panel.append(header,body,result);
  const parse=day=>new Date(day+'T00:00:00Z'),iso=d=>d.toISOString().slice(0,10);
  const shift=(day,n)=>iso(new Date(parse(day).getTime()+n*86400000));
  const monthAt=(day,n=0)=>{const d=parse(day);return iso(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1)));};
  const today=todayInTimeZone(timeZone);
  let cursor=monthAt(start||min||today),first='',closeTimer,sideContent=null;
  container.replaceChildren();
  const label=day=>day.slice(0,4)+'年 '+Number(day.slice(5,7))+'月';
  const topLayer=popup&&typeof panel.showPopover==='function';
  if(topLayer)panel.popover='manual';
  if(popup){panel.classList.add('is-popup');panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label',single?'选择日期':'选择日期范围');container.append(trigger,panel);}
  else container.append(panel);
  function display(){const full=start?(single?start:start+' ～ '+(end||'选择结束日期')):(single?'选择日期':'开始日期 —— 结束日期');trigger.textContent=full;trigger.title=full;result.textContent=full;}
  function paint(hover=first){
    const pair=first?[first,hover||first].sort():[start,end||start];
    panel.classList.toggle('range-preview',!!first);
    for(const cell of body.querySelectorAll('button[data-day]')){
      const day=cell.dataset.day,valid=!cell.disabled,band=valid&&!!pair[0]&&day>=pair[0]&&day<=pair[1];
      cell.classList.toggle('in-range',band);cell.classList.toggle('endpoint',band&&pair.includes(day));
      cell.classList.toggle('range-start',band&&day===pair[0]);cell.classList.toggle('range-end',band&&day===pair[1]);
      cell.setAttribute('aria-pressed',String(band&&pair.includes(day)));
    }
  }
  function close(){clearTimeout(closeTimer);first='';if(!popup){paint();return;}if(topLayer&&panel.matches(':popover-open'))panel.hidePopover();panel.hidden=true;trigger.setAttribute('aria-expanded','false');}
  function position(){
    if(!popup)return;
    const width=Math.min(single?300:530,Math.max(1,window.innerWidth-16));
    panel.dataset.layout=!single&&width<420?'stack':'dual';
    positionAnchoredPopup(trigger,panel,single?300:530);
  }
  function choose(day){if(!single&&!first){first=day;paint(day);return;}[start,end]=single?[day,day]:[first,day].sort();first='';display();paint();if(popup){close();trigger.focus();}onChange({start,end});}
  function draw(){
    header.replaceChildren();body.replaceChildren();
    function nav(symbol,name,offset){const btn=document.createElement('button');btn.type='button';btn.textContent=symbol;btn.className='aether-calendar-nav';btn.setAttribute('aria-label',name);const next=monthAt(cursor,offset);btn.disabled=!!((min&&next<monthAt(min))||(max&&next>monthAt(max)));btn.onclick=()=>{cursor=next;draw();header.querySelector('[aria-label="'+name+'"]')?.focus();};header.append(btn);}
    nav('«','上一年',-12);nav('‹','上一月',-1);
    const title=document.createElement('strong');title.textContent=single?label(cursor):label(cursor)+' · '+label(monthAt(cursor,1));header.append(title);
    nav('›','下一月',1);nav('»','下一年',12);
    for(const month of single?[cursor]:[cursor,monthAt(cursor,1)]){
      const grid=document.createElement('div');grid.className='aether-calendar-grid';body.append(grid);
      for(const weekday of '一二三四五六日'){const el=document.createElement('span');el.textContent=weekday;grid.append(el);}
      const monday=shift(month,1-(parse(month).getUTCDay()||7));
      for(let i=0;i<42;i++){const day=shift(monday,i),b=document.createElement('button');b.type='button';b.className='aether-calendar-day';b.dataset.day=day;b.textContent=Number(day.slice(-2));b.setAttribute('aria-label',day);
        const outside=day.slice(0,7)!==month.slice(0,7);b.disabled=outside||!!(min&&day<min)||!!(max&&day>max);b.classList.toggle('outside',outside);b.classList.toggle('today',day===today);
        b.onclick=()=>choose(day);b.onpointerenter=b.onfocus=()=>{if(!b.disabled)paint(day);};grid.append(b);}
    }
    applySideContent();paint();position();
  }
  function applySideContent(){
    const grids=Array.from(body.querySelectorAll(".aether-calendar-grid"));
    for(const grid of grids)grid.hidden=false;
    if(!sideContent)return;
    const grid=grids[sideContent.index];if(grid){grid.hidden=true;grid.after(sideContent.node);}
  }
  function setSideContent(index,node){if(sideContent)sideContent.node.remove();sideContent=node?{index,node}:null;applySideContent();}
  function open(){if(!popup||!panel.hidden)return;cursor=monthAt(start||min||today);previewPopupPlacement(trigger,panel,330);panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');draw();}
  function scheduleClose(){clearTimeout(closeTimer);closeTimer=setTimeout(()=>{if(!first&&!panel.matches(':hover')&&!trigger.matches(':hover')&&!panel.contains(container.getRootNode().activeElement))close();},320);}
  if(popup){
    trigger.onclick=()=>{if(panel.hidden){open();panel.querySelector('button:not(:disabled)')?.focus();}else close();};
    trigger.onpointerenter=()=>clearTimeout(closeTimer);
    trigger.onpointerleave=scheduleClose;
    panel.onpointerenter=()=>clearTimeout(closeTimer);
    panel.onpointerleave=scheduleClose;
    document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
    container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
    trackAnchoredPopup(container,trigger,panel,position,close,signal);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  }else body.onpointerleave=()=>paint();
  display();draw();
  return {get value(){return {start,end};},get pending(){return !!first;},setSideContent,open,close,restore(value){start=value.start||'';end=value.end||'';first='';cursor=monthAt(start||min||today);display();draw();},destroy(){close();abort.abort();container.replaceChildren();}};
}
/** Shared clock: one trigger and 2/3-column panel with optional minuteStep and min/max bounds. */
function createTimePicker(container,{value='00:00',seconds=value.split(':').length===3,inline=false,minuteStep=1,minTime='',maxTime='',onChange=()=>{}}={}){
  const abort=new AbortController(), signal=abort.signal;
  const step=Number.isInteger(minuteStep)&&minuteStep>=1&&minuteStep<=60?minuteStep:1;
  const toSecs=t=>{if(!t)return null;const p=String(t).split(':').map(n=>Number(n));if(p.some(n=>!Number.isFinite(n)))return null;return Math.max(0,Math.min(86399,(p[0]||0)*3600+(p[1]||0)*60+(p[2]||0)));};
  const normalize=v=>[23,59,59].slice(0,seconds?3:2).map((max,i)=>{
    let n=Math.max(0,Math.min(max,Math.trunc(Number(String(v).split(':')[i]))||0));
    if(i===1&&step>1)n=Math.floor(n/step)*step;
    return String(n).padStart(2,'0');
  }).join(':');
  value=normalize(value);
  let minS=toSecs(minTime),maxS=toSecs(maxTime);
  container.classList.add('aether-clock');
  const trigger=document.createElement('button'),panel=document.createElement('div');
  trigger.type='button';trigger.className='aether-input aether-clock-trigger';trigger.dataset.aetherNoSpring='1';trigger.setAttribute('aria-haspopup','dialog');
  panel.className='aether-calendar-panel aether-clock-panel'+(inline?'':' is-popup');panel.dataset.aetherNoSpring='1';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','选择时间');
  const topLayer=!inline&&typeof panel.showPopover==='function';if(topLayer)panel.popover='manual';
  const columns=document.createElement('div');columns.className='aether-clock-columns';
  const lists=[];
  for(const [i,max] of [23,59,59].slice(0,seconds?3:2).entries()){
    const col=document.createElement('div'),label=document.createElement('span'),list=document.createElement('div');
    label.textContent=['时','分','秒'][i];list.className='aether-clock-list';list.setAttribute('aria-label',label.textContent);
    const inc=i===1?step:1;
    for(let n=0;n<=max;n+=inc){const b=document.createElement('button');b.type='button';b.textContent=String(n).padStart(2,'0');b.dataset.unit=String(n);b.onclick=()=>{if(b.disabled)return;const parts=value.split(':');parts[i]=b.textContent;value=parts.join(':');paint();onChange(value);};list.append(b);}
    col.append(label,list);columns.append(col);lists.push(list);
  }
  const done=document.createElement('button');done.type='button';done.className='aether-btn sm primary';done.textContent='确定';done.onclick=()=>{close();trigger.focus();};
  panel.append(columns,done);container.replaceChildren(trigger,panel);
  if(inline){panel.classList.add("is-inline");container.replaceChildren(panel);panel.hidden=false;done.hidden=true;}
  function paint(){
    const parts=value.split(':').map(n=>Number(n)||0);
    const [curH,curM]=parts;
    trigger.textContent=value;
    lists.forEach((list,i)=>Array.from(list.children).forEach(b=>{
      const n=Number(b.dataset.unit);
      b.setAttribute('aria-pressed',String(b.textContent===value.split(':')[i]));
      let blocked=false;
      if(minS!==null||maxS!==null){
        if(i===0)blocked=(minS!==null&&n*3600+3599<minS)||(maxS!==null&&n*3600>maxS);
        else if(i===1)blocked=(minS!==null&&curH*3600+n*60+59<minS)||(maxS!==null&&curH*3600+n*60>maxS);
        else blocked=(minS!==null&&curH*3600+curM*60+n<minS)||(maxS!==null&&curH*3600+curM*60+n>maxS);
      }
      b.disabled=blocked;
    }));
  }
  function setBounds(next={}){
    if('minTime' in next)minS=toSecs(next.minTime);
    if('maxTime' in next)maxS=toSecs(next.maxTime);
    paint();
  }
  function position(){if(!inline)positionAnchoredPopup(trigger,panel,seconds?288:230);}
  let closeTimer;
  function open(){clearTimeout(closeTimer);if(!panel.hidden)return;if(!inline)previewPopupPlacement(trigger,panel,290);panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');position();lists.forEach(list=>{const active=list.querySelector('[aria-pressed="true"]');if(active)list.scrollTop=active.offsetTop-list.clientHeight/2+active.offsetHeight/2;});}
  function close(){clearTimeout(closeTimer);if(inline)return;if(topLayer&&panel.matches(':popover-open'))panel.hidePopover();panel.hidden=true;trigger.setAttribute('aria-expanded','false');}
  function scheduleClose(){clearTimeout(closeTimer);closeTimer=setTimeout(()=>{if(!panel.hidden&&!panel.matches(':hover')&&!trigger.matches(':hover'))close();},260);}
  trigger.onclick=()=>panel.hidden?open():close();
  if(!inline){
    trigger.onpointerenter=()=>clearTimeout(closeTimer);
    trigger.onpointerleave=scheduleClose;
    panel.onpointerenter=()=>clearTimeout(closeTimer);
    panel.onpointerleave=scheduleClose;
  }
  document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
  container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
  if(!inline)trackAnchoredPopup(container,trigger,panel,position,close,signal);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  if(!inline)close();paint();
  return {get value(){return value;},open,close,setBounds,restore(v){value=normalize(v);paint();},destroy(){close();abort.abort();container.replaceChildren();}};
}
/** Date and clock share one outer frame, reusing the individual pickers. */
function createDateTimePicker(container,{date='',time='00:00:00',seconds=true,minuteStep=1,min='',max='',minTime='',maxTime='',timeZone='',onChange=()=>{}}={}){
  container.classList.add('aether-datetime');
  const day=document.createElement('div'),clock=document.createElement('div');container.replaceChildren(day,clock);
  const emit=()=>onChange({date:calendar.value.start,time:picker.value});
  const calendar=createDateRangePicker(day,{start:date,end:date,single:true,popup:true,min,max,timeZone,onChange:emit});
  const picker=createTimePicker(clock,{value:time,seconds,minuteStep,minTime,maxTime,onChange:emit});
  return {get value(){return {date:calendar.value.start,time:picker.value};},restore(v){calendar.restore({start:v.date,end:v.date});picker.restore(v.time);},destroy(){calendar.destroy();picker.destroy();container.replaceChildren();}};
}
/** One fused range popup, with a shared calendar and start/end clock panes. */
function createDateTimeRangePicker(container,{startDate='',endDate='',startTime='',endTime='',seconds=true,minuteStep=1,min='',max='',timeZone='',onChange=()=>{}}={}){
  const abort=new AbortController(),signal=abort.signal;
  const fallbackStart=seconds?'00:00:00':'00:00';
  const fallbackEnd=seconds?'23:59:59':'23:59';
  const normalizeTime=(t,fallback)=>{
    const raw=String(t||fallback);
    const parts=raw.split(':').map(n=>String(Math.max(0,Math.trunc(Number(n))||0)).padStart(2,'0'));
    return seconds?[parts[0]||'00',parts[1]||'00',parts[2]||'00'].join(':'):[parts[0]||'00',parts[1]||'00'].join(':');
  };
  let committed={startDate,endDate,startTime:normalizeTime(startTime,fallbackStart),endTime:normalizeTime(endTime,fallbackEnd)},draft={...committed},side='';
  const trigger=document.createElement('button'),panel=document.createElement('div'),dateHost=document.createElement('div'),timeHost=document.createElement('div'),foot=document.createElement('div'),error=document.createElement('div');
  container.classList.add('aether-calendar','aether-datetime-range');
  trigger.type='button';trigger.className='aether-input aether-calendar-trigger';trigger.dataset.aetherNoSpring='1';trigger.setAttribute('aria-haspopup','dialog');
  panel.className='aether-calendar-panel aether-fused-panel is-popup';panel.dataset.aetherNoSpring='1';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','选择日期时间范围');
  const topLayer=typeof panel.showPopover==='function';if(topLayer)panel.popover='manual';
  foot.className='aether-fused-preview';error.className='aether-fused-error';error.setAttribute('role','alert');
  const calendar=createDateRangePicker(dateHost,{start:startDate,end:endDate,min,max,timeZone,onChange:({start,end})=>{draft.startDate=start;draft.endDate=end;paint();}});
  timeHost.classList.add('aether-fused-clock-side');
  const clock=createTimePicker(timeHost,{value:committed.startTime,seconds,minuteStep,inline:true,onChange:v=>{draft[side+'Time']=v;paint();}});
  const buttons=[];
  for(const key of ['start','end']){
    const group=document.createElement('div');group.className='aether-fused-side';
    for(const type of ['Date','Time']){
      const b=document.createElement('button');b.type='button';b.className='aether-fused-part';b.onclick=()=>{side=type==='Time'?key:'';calendar.setSideContent(side==='end'?1:0,side?timeHost:null);if(side){timeHost.setAttribute('aria-label',side==='start'?'开始时间':'结束时间');clock.restore(draft[side+'Time']);for(const list of timeHost.querySelectorAll('.aether-clock-list')){const active=list.querySelector('[aria-pressed=true]');if(active)list.scrollTop=active.offsetTop-list.clientHeight/2+active.offsetHeight/2;}}paint();position();};buttons.push({key,type,b});group.append(b);
    }foot.append(group);
  }
  const done=document.createElement('button');done.type='button';done.className='aether-btn primary';done.textContent='确定';
  done.onclick=()=>{if(calendar.pending||!draft.startDate||!draft.endDate||draft.startDate+'T'+draft.startTime>draft.endDate+'T'+draft.endTime){error.textContent='请选择有效的开始和结束日期时间';return;}committed={...draft};close();onChange({...committed});trigger.focus();};
  panel.append(dateHost,foot,error,done);container.replaceChildren(trigger,panel);
  function paint(){trigger.textContent=committed.startDate?committed.startDate+' '+committed.startTime+' ～ '+committed.endDate+' '+committed.endTime:'开始日期时间 —— 结束日期时间';for(const {key,type,b} of buttons){b.textContent=draft[key+type]||(type==='Date'?'选择日期':fallbackStart);b.setAttribute('aria-pressed',String(type==='Time'?side===key:side!==key));}error.textContent='';}
  function position(){positionAnchoredPopup(trigger,panel,550);}
  function open(){if(!panel.hidden)return;draft={...committed};side='';calendar.setSideContent(0,null);calendar.restore({start:draft.startDate,end:draft.endDate});previewPopupPlacement(trigger,panel,430);panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');paint();position();}
  function close(){if(topLayer&&panel.matches(':popover-open'))panel.hidePopover();panel.hidden=true;trigger.setAttribute('aria-expanded','false');paint();}
  trigger.onclick=()=>panel.hidden?open():close();
  document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
  container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
  trackAnchoredPopup(container,trigger,panel,position,close,signal);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  close();
  return {get value(){return {...committed};},open,close,restore(v){committed={...committed,...v,startTime:normalizeTime(v?.startTime??committed.startTime,fallbackStart),endTime:normalizeTime(v?.endTime??committed.endTime,fallbackEnd)};draft={...committed};close();},destroy(){close();abort.abort();calendar.destroy();clock.destroy();container.replaceChildren();}};
}
/** One continuous physical thumb, including unequal option widths and rapid retargeting. */
function createSegmentedControl(container,options,{value=options[0]?.value,onChange=()=>{},hoverPreview=true}={}){
  container.classList.add('aether-segment','has-slider');const buttons=[];
  const slider=document.createElement('span');slider.className='aether-segment-slider';slider.setAttribute('aria-hidden','true');
  const preview=document.createElement('span');preview.className='aether-segment-preview';preview.setAttribute('aria-hidden','true');
  let initialized=false,disposed=false,hovered=null;
  function position(el,b){el.style.width=b.offsetWidth+'px';el.style.height=b.offsetHeight+'px';el.style.transform='translate3d('+b.offsetLeft+'px,'+b.offsetTop+'px,0)';}
  function syncPreview(){const b=hovered;preview.classList.toggle('visible',!!b&&!b.classList.contains('active'));if(b)position(preview,b);}
  function sync(){
    const b=buttons.find(([,o])=>o.value===value)?.[0];
    if(!b||!b.offsetWidth)return;
    slider.style.width=b.offsetWidth+'px';slider.style.height=b.offsetHeight+'px';
    slider.style.transform='translate3d('+b.offsetLeft+'px,'+b.offsetTop+'px,0)';
    if(!initialized){initialized=true;slider.getBoundingClientRect();container.classList.add('slider-ready');}syncPreview();
  }
  function select(next){if(disposed||!options.some(o=>o.value===next))return;value=next;buttons.forEach(([b,o])=>{b.classList.toggle('active',o.value===value);b.setAttribute('aria-pressed',String(o.value===value));});sync();}
  container.replaceChildren(preview,slider);
  for(const option of options){const b=document.createElement('button');b.type='button';b.className='aether-segment-btn';b.textContent=option.label;b.addEventListener('click',()=>{select(option.value);onChange(value);});if(hoverPreview){b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&matchMedia('(hover: hover) and (pointer: fine)').matches){hovered=b;syncPreview();}});b.addEventListener('pointerleave',()=>{if(hovered===b){hovered=null;syncPreview();}});}buttons.push([b,option]);container.append(b);}
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(sync):null;
  observer?.observe(container);buttons.forEach(([b])=>observer?.observe(b));
  select(value);
  return {select,get value(){return value;},destroy(){disposed=true;observer?.disconnect();container.classList.remove('has-slider','slider-ready');container.replaceChildren();}};
}
function createTaskToolbar(container,{onAction=()=>{}}={}){
  const actions=[['start','开始'],['pause','暂停'],['resume','继续'],['stop','停止']];
  let state='idle';const buttons=new Map();container.replaceChildren();
  const enabled={idle:['start'],running:['pause','stop'],paused:['resume','stop']};
  function setState(next){if(!enabled[next])return;state=next;for(const [k,b] of buttons)b.disabled=!enabled[state].includes(k);}
  for(const [k,label] of actions){const b=document.createElement('button');b.type='button';b.className='aether-btn'+(k==='start'?' primary':'');b.textContent=label;b.dataset.action=k;b.addEventListener('click',()=>onAction(k));buttons.set(k,b);container.append(b);}
  setState(state);return {setState,get state(){return state;},destroy(){container.replaceChildren();}};
}
return {createVirtualQueue, createIncrementalLog, computePopupPosition, createDateRangePicker, createDateTimePicker, createDateTimeRangePicker, createTimePicker, createSegmentedControl, createTaskToolbar};
})();
