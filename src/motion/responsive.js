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

export function captureResponsiveMotion(consoleEl, currentLayout, nextLayout, { open = true, minimized = false, allowSameLayout = false } = {}) {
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

export function finishResponsiveMotion(consoleEl, items) {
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

export function installDetailsMotion(root) {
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

export { animateReorder } from "./reorder.js";
