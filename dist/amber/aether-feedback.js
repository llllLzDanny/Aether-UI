/*! Aether UI v2.1.0-alpha23 | theme: amber | MIT License | Author: Danny Liang */
const AetherFeedback = (() => {
/**
 * Aether UI · Floating Toast Manager
 */

function escapeHTML(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function createToastManager(container) {
  const timers = new Set(), frames = new Set();
  const later = (fn,ms) => { const id=setTimeout(()=>{timers.delete(id);fn();},ms);timers.add(id); };
  function toast(message, type = 'info', duration = 2600) {
    if (!container) return;
    const item = document.createElement('div');
    item.className = `aether-toast ${type}`;
    const glyph = type === 'error' ? '!' : type === 'success' ? '✓' : 'i';
    item.innerHTML = `<span class="aether-toast-glyph">${glyph}</span><span class="aether-toast-msg">${escapeHTML(message)}</span>`;
    container.append(item);
    const frame=requestAnimationFrame(()=>{frames.delete(frame);item.classList.add('in');});frames.add(frame);
    later(() => {
      item.classList.remove('in');
      later(() => item.remove(), 260);
    }, duration);
  }
  toast.destroy=()=>{timers.forEach(clearTimeout);frames.forEach(cancelAnimationFrame);timers.clear();frames.clear();container?.replaceChildren();};
  return toast;
}
/**
 * Aether UI · In-Console Confirmation Dialog
 *
 * Sculpted confirmation modal with flowing Aether Aura, keyboard Escape support,
 * backdrop dismissal, focus management, and single-active instance cleanup.
 */

function escapeConfirmHTML(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function createConfirmDialog(mount) {
  let activeCleanup = null;

  function confirm(message, options = {}) {
    const {
      title = '二次确认',
      eyebrow = '等待确认',
      confirmText = '确认',
      cancelText = '取消',
      tone = 'danger'
    } = options;
    if (activeCleanup) activeCleanup(false);
    const target = typeof mount === 'function' ? mount() : mount;
    if (!target) return Promise.resolve(false);

    return new Promise((resolve) => {
      const backdrop = document.createElement('div');
      backdrop.className = 'aether-confirm-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-label', title);

      const confirmCls = tone === 'primary' ? 'aether-btn primary' : 'aether-btn danger';
      backdrop.innerHTML = `
        <div class="aether-confirm-dialog">
          <div class="aether-confirm-aura" aria-hidden="true">
            <div class="aether-confirm-aura-halo"><div class="aether-confirm-aura-spinner"></div></div>
            <div class="aether-confirm-aura-glow"></div>
          </div>
          <div class="aether-confirm-surface">
            <div class="aether-confirm-head">
              <span class="aether-confirm-eyebrow"><span class="aether-confirm-dot"></span>${escapeConfirmHTML(eyebrow)}</span>
              <h3 class="aether-confirm-title">${escapeConfirmHTML(title)}</h3>
            </div>
            <p class="aether-confirm-msg">${escapeConfirmHTML(message)}</p>
            <div class="aether-confirm-actions">
              <button class="aether-btn" type="button" data-aether-confirm="cancel">${escapeConfirmHTML(cancelText)}</button>
              <button class="${confirmCls}" type="button" data-aether-confirm="ok">${escapeConfirmHTML(confirmText)}</button>
            </div>
          </div>
        </div>
      `;

      const cancelBtn = backdrop.querySelector('[data-aether-confirm="cancel"]');
      const okBtn = backdrop.querySelector('[data-aether-confirm="ok"]');
      let settled = false;

      const done = (result) => {
        if (settled) return;
        settled = true;
        if (activeCleanup === done) activeCleanup = null;
        document.removeEventListener('keydown', onKey, true);
        backdrop.classList.remove('in');
        setTimeout(() => backdrop.remove(), 220);
        resolve(result);
      };

      const onKey = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          done(false);
        }
      };

      activeCleanup = done;
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) done(false);
      });
      cancelBtn.onclick = () => done(false);
      okBtn.onclick = () => done(true);
      document.addEventListener('keydown', onKey, true);
      target.append(backdrop);
      requestAnimationFrame(() => {
        backdrop.classList.add('in');
        cancelBtn.focus?.();
      });
    });
  }

  confirm.destroy = () => {
    if (activeCleanup) activeCleanup(false);
  };

  return confirm;
}
return {createToastManager, createConfirmDialog};
})();
