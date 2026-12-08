/**
 * Aether UI · Color Mode Controller
 *
 * Supports `mode: 'light' | 'dark' | 'system'`.
 * When set to `'system'`, automatically tracks OS `prefers-color-scheme` changes.
 */

export const VALID_MODES = Object.freeze(['light', 'dark', 'system']);

export function normalizeMode(mode = 'light') {
  return VALID_MODES.includes(mode) ? mode : 'light';
}

export function resolveMode(mode = 'light', matchMediaFn = globalThis.matchMedia?.bind(globalThis)) {
  const normalized = normalizeMode(mode);
  if (normalized === 'light' || normalized === 'dark') return normalized;
  try {
    if (typeof matchMediaFn === 'function' && matchMediaFn('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {}
  return 'light';
}

export function createModeController(initialMode = 'light', onChange = () => {}) {
  let mode = normalizeMode(initialMode);
  let resolved = resolveMode(mode);
  let mediaQuery = null;

  const handleSystemChange = () => {
    if (mode !== 'system') return;
    const next = resolveMode('system');
    if (next !== resolved) {
      resolved = next;
      onChange({ mode, resolved });
    }
  };

  function bindSystemListener() {
    unbindSystemListener();
    if (mode !== 'system' || typeof globalThis.matchMedia !== 'function') return;
    mediaQuery = globalThis.matchMedia('(prefers-color-scheme: dark)');
    if (mediaQuery.addEventListener) mediaQuery.addEventListener('change', handleSystemChange);
    else if (mediaQuery.addListener) mediaQuery.addListener(handleSystemChange);
  }

  function unbindSystemListener() {
    if (!mediaQuery) return;
    if (mediaQuery.removeEventListener) mediaQuery.removeEventListener('change', handleSystemChange);
    else if (mediaQuery.removeListener) mediaQuery.removeListener(handleSystemChange);
    mediaQuery = null;
  }

  bindSystemListener();

  return {
    getMode: () => mode,
    getResolved: () => resolved,
    setMode(nextMode) {
      mode = normalizeMode(nextMode);
      resolved = resolveMode(mode);
      bindSystemListener();
      onChange({ mode, resolved });
      return { mode, resolved };
    },
    cycle() {
      const order = ['light', 'dark', 'system'];
      const next = order[(order.indexOf(mode) + 1) % order.length];
      return this.setMode(next);
    },
    destroy() {
      unbindSystemListener();
    }
  };
}
