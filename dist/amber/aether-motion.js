/*! Aether UI v2.1.0-alpha25 | theme: amber | MIT License | Author: Danny Liang */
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
  selector = '.aether-btn:not(:disabled), .aether-win-btn:not(:disabled), .aether-nav-item:not(:disabled), .aether-brand:not(:disabled), .aether-select:not(:disabled), .aether-select-trigger:not(:disabled), .aether-calendar-trigger:not(:disabled), .aether-clock-trigger:not(:disabled), .aether-details > summary, .aether-dropzone',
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
    return btn && !btn.disabled ? btn : null;
  };

  const pressTier = (btn) => {
    if (tierFor) return tierFor(btn);
    if (btn.matches?.('.aether-dropzone')) return 'subtle';
    if (btn.matches?.('.aether-select, .aether-select-trigger, .aether-calendar-trigger, .aether-clock-trigger, .aether-details > summary')) return 'soft';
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
/** Synchronize relative scroll position without feedback writes below one pixel. */
function syncScrollRatio(from,to){
  if(!from||!to)return;
  const max=from.scrollHeight-from.clientHeight;
  const ratio=max>0?Math.max(0,Math.min(1,from.scrollTop/max)):1;
  const top=ratio*Math.max(0,to.scrollHeight-to.clientHeight);
  if(Math.abs(to.scrollTop-top)>1)to.scrollTop=top;
}
