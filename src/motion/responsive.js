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
  '.aether-topbar .aether-crumb',
  '.aether-topbar .aether-top-controls',
  '.aether-page-head > *',
  '.aether-grid > *',
  '.aether-row > *',
  '.aether-card'
].join(',');

export function captureResponsiveMotion(consoleEl, currentLayout, nextLayout, { open = true, minimized = false } = {}) {
  if (!consoleEl || !currentLayout || currentLayout === nextLayout || minimized || !open) return null;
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
      height: rect.height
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
    if (!rect.width || !rect.height) continue;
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
    const opacity=details.open?Number(getComputedStyle(body).opacity):0;
    if(previous){previous.anim.onfinish=null;previous.anim.cancel();previous.fade.cancel();}
    details.open=isOpen;
    const to=details.getBoundingClientRect().height;
    details.open=true;
    const timing={duration:240,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'};
    const anim=details.animate([{height:from+'px',overflow:'hidden'},{height:to+'px',overflow:'hidden'}],timing);
    const fade=body.animate([{opacity},{opacity:isOpen?1:0}],timing);
    const entry={anim,fade,target:isOpen};active.set(details,entry);
    anim.onfinish=()=>{if(active.get(details)!==entry)return;details.open=isOpen;active.delete(details);anim.cancel();fade.cancel();};


  };

  root.addEventListener('click', onClick);
  return () => {root.removeEventListener('click',onClick);for(const [details,{anim,fade,target}] of active){anim.onfinish=null;anim.cancel();fade.cancel();details.open=target;}active.clear();};
}

export { animateReorder } from "./reorder.js";
