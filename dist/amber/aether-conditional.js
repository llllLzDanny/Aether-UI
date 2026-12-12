/*! Aether UI v2.1.0-alpha11 | theme: amber | MIT License | Author: Danny Liang */
const AetherConditionalMotion = (() => {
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
