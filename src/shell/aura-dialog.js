/**
 * Aether UI · Aura dialog
 *
 * Upgrades any native <dialog> opened inside a host with the shared modal
 * treatment matching Aether's confirmation dialog: blurred host window
 * backdrop, rotating 4-side flowing aura halo + bottom glow, host-centred
 * positioning, and smooth enter/exit transitions.
 */
export function installAuraDialogs(root, {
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
