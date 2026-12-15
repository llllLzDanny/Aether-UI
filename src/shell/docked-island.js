/**
 * Aether UI · Docked island morph (window ↔ Dynamic Island)
 *
 * The exact two-stage tuck/bloom Console uses. Hosts pass their element,
 * state accessor and side-effect callbacks; the controller owns the morph
 * shell, its keyframes and the cancel/finish bookkeeping.
 */
import { sampleIslandSpring } from '../motion/spring.js';

export function createDockedIslandMorph({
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
export function installIslandRestoreGesture({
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
