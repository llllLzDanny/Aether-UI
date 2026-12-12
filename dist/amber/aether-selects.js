/*! Aether UI v2.1.0-alpha26 | theme: amber | MIT License | Author: Danny Liang */
const AetherSelects = (() => {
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
