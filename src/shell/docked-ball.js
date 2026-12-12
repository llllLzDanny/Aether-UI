/**
 * Aether UI · Docked window ↔ floating-ball flight
 *
 * Two-track morph: the window shrinks into the ball centre while the ball
 * reveals itself, and the reverse on open. Hosts provide state and side effects.
 */
import { computeBallTransitionFrames } from './geometry.js';

export function createDockedBallFlight({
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
