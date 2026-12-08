/**
 * Aether Island & Ball Morph Engine
 *
 * Two-stage liquid morph shell & dual-track floating ball flight:
 * 1. Window <-> Dynamic Island two-stage liquid morph shell:
 *    - Minimize: 190ms cubic tuck into compact capsule -> sampleIslandSpring(340, 24, 22) bloom
 *    - Expand: optional 90ms tactile press (0.955) -> sampleIslandSpring(320, 28, 28) spring expand
 * 2. Window <-> 3D Floating Ball dual-track flight morph:
 *    - 420ms curved scale/translate flight into ball center + 460ms ball pop-reveal (0.82 -> 1.1 -> 1)
 */

import { sampleIslandSpring } from './spring.js';

export function createWindowMorphController({
  shadow,
  consoleEl,
  ballEl,
  islandAuraEl,
  getState,
  applyMinimizedState,
  applyOpenState,
  applyGeometry,
  syncAuraPosition,
  lockAura = () => {}
}) {
  let islandMorphState = null;
  let windowToBallAnim = null;
  let ballRevealAnim = null;
  let windowAuraAnim = null;
  let closingToBall = false;
  let pendingOpen = null;

  function cancelIslandMorph() {
    if (!islandMorphState) return;
    const { shell, shellAnim, fadeAnim, pressAnim, auraAnim } = islandMorphState;
    islandMorphState = null;
    auraAnim?.cancel();
    lockAura(false);
    pressAnim?.cancel();
    if(shellAnim){shellAnim.onfinish=null;shellAnim.oncancel=null;shellAnim.cancel();}
    fadeAnim?.cancel();
    shell?.remove();
    consoleEl.classList.remove('island-morphing');
    consoleEl.style.removeProperty('opacity');
    consoleEl.style.removeProperty('scale');
    syncAuraPosition();
  }

  function animateMinimized(targetMinimized, opts = {}) {
    const target = Boolean(targetMinimized);
    if (pendingOpen !== null) return;
    cancelIslandMorph();
    const state = getState();
    if (target === state.minimized) return;

    const reduced = typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !state.open || typeof consoleEl.animate !== 'function') {
      applyMinimizedState(target);
      applyGeometry();
      syncAuraPosition();
      return;
    }

    const readRadius = (el, r, fallback) => {
      const raw = parseFloat(getComputedStyle(el).borderRadius);
      const val = Number.isFinite(raw) ? raw : fallback;
      return Math.max(0, Math.min(val, r.width / 2, r.height / 2));
    };

    const startMorph = (overrideFromRect) => {
      const fromRect = overrideFromRect || consoleEl.getBoundingClientRect();
      const fromR = readRadius(consoleEl, fromRect, state.minimized ? 27 : 28);

      lockAura(true);
      islandAuraEl.classList.remove("layout-transition");
      consoleEl.classList.add('island-morphing');
      applyMinimizedState(target);
      applyGeometry();

      const toRect = consoleEl.getBoundingClientRect();
      const toR = readRadius(consoleEl, toRect, target ? 27 : 28);
      if (!fromRect.width || !fromRect.height || !toRect.width || !toRect.height) {
        consoleEl.classList.remove('island-morphing');
        lockAura(false); syncAuraPosition();
        return;
      }

      const shell = document.createElement('div');
      shell.className = target ? 'aether-island-morph-shell' : 'aether-island-morph-shell is-expanding';
      shell.dataset.aetherTheme = consoleEl.dataset.aetherTheme || 'iris';
      shell.dataset.theme = consoleEl.dataset.theme || 'light';
      shadow.append(shell);

      syncAuraPosition();
      consoleEl.style.opacity = '0';

      let frames;
      let totalDuration;
      let handoffAt;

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
            left: `${(fromRect.left + (compactRect.left - fromRect.left) * e).toFixed(2)}px`,
            top: `${(fromRect.top + (compactRect.top - fromRect.top) * e).toFixed(2)}px`,
            width: `${Math.max(48, fromRect.width + (compactRect.width - fromRect.width) * e).toFixed(2)}px`,
            height: `${Math.max(40, fromRect.height + (compactRect.height - fromRect.height) * e).toFixed(2)}px`,
            borderRadius: `${Math.max(0, fromR + (compactRect.r - fromR) * e).toFixed(2)}px`,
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
            left: `${l.toFixed(2)}px`,
            top: `${top.toFixed(2)}px`,
            width: `${w.toFixed(2)}px`,
            height: `${h.toFixed(2)}px`,
            borderRadius: `${r.toFixed(2)}px`,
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
            left: `${l.toFixed(2)}px`,
            top: `${top.toFixed(2)}px`,
            width: `${w.toFixed(2)}px`,
            height: `${h.toFixed(2)}px`,
            borderRadius: `${r.toFixed(2)}px`,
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

      const auraAnim = state.thinking && !islandAuraEl.hidden ? islandAuraEl.animate(
        frames.map(({opacity,...frame})=>({...frame,opacity:1})), {duration:totalDuration,easing:'linear',fill:'forwards'}
      ) : null;
      const morph = { shell, shellAnim, fadeAnim, auraAnim };
      islandMorphState = morph;
      const finish = () => {
        if (islandMorphState !== morph) return;
        cancelIslandMorph();
      };
      shellAnim.onfinish = finish;
      shellAnim.oncancel = finish;
    };

    if (!target && opts.pressFeedback) {
      const morph = {};
      islandMorphState = morph;
      consoleEl.classList.add('island-morphing');
      const pressAnim = consoleEl.animate(
        [{ scale: '1' }, { scale: '0.955' }],
        { duration: 90, easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)', fill: 'forwards' }
      );
      morph.pressAnim = pressAnim;
      pressAnim.onfinish = () => {
        if (islandMorphState !== morph) return;
        const pressedRect = consoleEl.getBoundingClientRect();
        pressAnim.cancel();
        islandMorphState = null;
        startMorph(pressedRect);
      };
      return;
    }

    startMorph();
  }

  function ballTransitionFrames(frame, ball) {
    const x = ball.left + ball.width / 2 - (frame.left + frame.width / 2);
    const y = ball.top + ball.height / 2 - (frame.top + frame.height / 2);
    const scale = ball.width / Math.max(frame.width, frame.height);
    return [
      {
        transformOrigin: 'center',
        transform: 'translate(0, 0) scale(1)',
        borderRadius: getComputedStyle(consoleEl).borderRadius,
        opacity: 1
      },
      {
        transformOrigin: 'center',
        transform: `translate(${x}px, ${y}px) scale(${scale})`,
        borderRadius: '50%',
        opacity: 0
      }
    ];
  }

  function animateWindowToBall(targetOpen) {
    const open = Boolean(targetOpen);
    const state = getState();
    const wasClosing = closingToBall;
    if (open === state.open && !wasClosing) return;

    cancelIslandMorph();
    windowAuraAnim?.cancel();
    windowAuraAnim = null;
    windowToBallAnim?.cancel();
    ballRevealAnim?.cancel();
    windowToBallAnim = null;
    closingToBall = false;

    const moveFocus = (open ? ballEl : consoleEl).contains(shadow.activeElement);
    const finish = () => {
      pendingOpen = null; lockAura(false);
      consoleEl.inert = false;
      applyOpenState(open);
      if (moveFocus) (open ? shadow.getElementById("closeBtn") : ballEl)?.focus({preventScroll:true});
    };

    const reduced = typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (typeof consoleEl.animate !== 'function' || reduced || (open && wasClosing)) {
      finish();
      return;
    }

    ballEl.hidden = false;
    const ball = ballEl.getBoundingClientRect();
    if (open) applyOpenState(true);
    const frame = consoleEl.getBoundingClientRect();
    if (!frame.width || !frame.height || !ball.width || !ball.height) {
      finish();
      return;
    }

    const frames = ballTransitionFrames(frame, ball);
    if (open) {
      frames.reverse();
      frames[0].opacity = 1;
    } else {
      ballRevealAnim = ballEl.animate([
        { opacity: 0, scale: '0.82' },
        { opacity: 0, scale: '0.82', offset: 0.5 },
        { opacity: 1, scale: '1.1', offset: 0.84 },
        { opacity: 1, scale: '1' }
      ], { duration: 460 });
    }

    pendingOpen = open;
    islandAuraEl.classList.remove("layout-transition");
    lockAura(true);
    consoleEl.inert = true;
    closingToBall = !open;
    const timing = {
      duration: 420,
      easing: open ? 'cubic-bezier(.22, .72, .28, 1)' : 'cubic-bezier(.45, .02, .32, 1)',
      fill: 'forwards'
    };

    if (islandAuraEl && !islandAuraEl.hidden && typeof islandAuraEl.animate === 'function') {
      const auraOpacity = Number(getComputedStyle(islandAuraEl).opacity ?? 1);
      const auraFrames = ballTransitionFrames(frame, ball).map((key, i) => ({
        ...key,
        opacity: i === 0 ? (open ? 1 : auraOpacity) : 0
      }));
      if (open) auraFrames.reverse();
      windowAuraAnim = islandAuraEl.animate(auraFrames, timing);
    }

    const anim = consoleEl.animate(frames, timing);
    windowToBallAnim = anim;
    anim.onfinish = () => {
      if (windowToBallAnim !== anim) return;
      windowToBallAnim = null;
      closingToBall = false;
      anim.cancel();
      windowAuraAnim?.cancel();
      windowAuraAnim = null;
      finish();
    };
  }

  return {
    animateMinimized,
    animateWindowToBall,
    settle() {
      cancelIslandMorph();
      if (pendingOpen !== null) { const target=pendingOpen; pendingOpen=null; windowToBallAnim?.cancel(); windowToBallAnim=null; windowAuraAnim?.cancel(); ballRevealAnim?.cancel(); closingToBall=false; lockAura(false); consoleEl.inert=false; applyOpenState(target); }
    },
    cancel() {
      cancelIslandMorph();
      windowToBallAnim?.cancel();
      ballRevealAnim?.cancel();
      windowAuraAnim?.cancel();
    }
  };
}
