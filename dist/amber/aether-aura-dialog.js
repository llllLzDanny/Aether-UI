/*! Aether UI v2.1.3 | theme: amber | MIT License | Author: Danny Liang */
const AetherAuraDialog = (() => {
/**
 * Aether UI · Aura dialog
 *
 * Upgrades any native <dialog> opened inside a host with the shared modal
 * treatment: blurred script behind, animated aura border, centred over the
 * host window (not merely the viewport).
 */
function installAuraDialogs(root, {
  selector = 'dialog',
  getAnchor = null,
  className = 'aether-aura-dialog'
} = {}) {
  if (!root) return () => {};

  const centre = (dialog) => {
    const anchor = getAnchor?.();
    if (!anchor || typeof anchor.getBoundingClientRect !== 'function') return;
    const rect = anchor.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dialog.style.left = `${rect.left + rect.width / 2}px`;
    dialog.style.top = `${rect.top + rect.height / 2}px`;
  };

  const enhance = (dialog) => {
    if (!(dialog instanceof HTMLElement) || !dialog.matches?.(selector)) return;
    if (dialog.dataset.aetherAura === '1') { centre(dialog); return; }
    dialog.dataset.aetherAura = '1';
    dialog.classList.add(className);
    const surface = document.createElement('div');
    surface.className = 'aether-aura-dialog-surface';
    surface.setAttribute('aria-hidden', 'true');
    const ring = document.createElement('div');
    ring.className = 'aether-aura-dialog-ring';
    ring.setAttribute('aria-hidden', 'true');
    ring.innerHTML = '<div class="aether-aura-dialog-ring-spin"></div>';
    const ringGlow = ring.cloneNode(true);
    ringGlow.className = 'aether-aura-dialog-ring-glow';
    dialog.prepend(surface, ring, ringGlow);
    centre(dialog);
  };

  const onToggle = (event) => {
    const dialog = event.target;
    if (dialog?.open) enhance(dialog);
  };
  const onResize = () => {
    for (const dialog of root.querySelectorAll?.(`${selector}[open].${className}`) || []) centre(dialog);
  };

  root.addEventListener?.('toggle', onToggle, true);
  window.addEventListener('resize', onResize);
  return () => {
    root.removeEventListener?.('toggle', onToggle, true);
    window.removeEventListener('resize', onResize);
  };
}
return {installAuraDialogs};
})();
