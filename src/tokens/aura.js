/**
 * Aether UI · Aura Effect Registry
 *
 * Lighting / aura effects are intentionally decoupled from color themes so all
 * themes share the unified Console aura style by default, while preserving a
 * clean extension point (`registerAura`) for future custom lighting effects.
 */

export const BUILTIN_AURAS = {
  default: {
    id: 'default',
    name: 'Console Aura',
    label: '默认光效',
    description: 'Unified pastel blue-violet-pink thinking aura matching Console.',
    light: {
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #ff5c93 0deg, #ff8f5c 52deg, #ffd479 105deg, #4ae3a8 160deg, #4cc3ff 215deg, #7478ff 270deg, #b86bff 318deg, #ff5c93 360deg)',
      '--aether-aura-glow':
        'linear-gradient(90deg, #ff5c93, #ffd479, #4ae3a8, #4cc3ff, #b86bff)'
    },
    dark: {
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #ff5c93 0deg, #ff8f5c 52deg, #ffd479 105deg, #4ae3a8 160deg, #4cc3ff 215deg, #7478ff 270deg, #b86bff 318deg, #ff5c93 360deg)',
      '--aether-aura-glow':
        'linear-gradient(90deg, #ff5c93, #ffd479, #4ae3a8, #4cc3ff, #b86bff)'
    }
  },
  off: {
    id: 'off',
    name: 'Aura Off',
    label: '无光效',
    description: 'Disables rotating aura and outer glow for ultra-low-load environments.',
    light: {
      '--aether-aura-spectrum': 'none',
      '--aether-aura-glow': 'none'
    },
    dark: {
      '--aether-aura-spectrum': 'none',
      '--aether-aura-glow': 'none'
    }
  }
};

const customAuras = new Map();

export function registerAura(id, definition) {
  if (!id || typeof id !== 'string') throw new TypeError('Aether UI: aura id must be a non-empty string');
  if (!definition?.light || !definition?.dark) {
    throw new TypeError(`Aether UI: aura "${id}" must provide both light and dark token maps`);
  }
  const normalized = {
    id,
    name: definition.name || `Aura ${id.charAt(0).toUpperCase()}${id.slice(1)}`,
    label: definition.label || id,
    description: definition.description || '',
    light: { ...BUILTIN_AURAS.default.light, ...definition.light },
    dark: { ...BUILTIN_AURAS.default.dark, ...definition.dark }
  };
  customAuras.set(id, normalized);
  return normalized;
}

export function getAura(id = 'default') {
  return customAuras.get(id) || BUILTIN_AURAS[id] || BUILTIN_AURAS.default;
}

export function listAuras() {
  return [...Object.values(BUILTIN_AURAS), ...customAuras.values()];
}

export function renderAuraCSS(auraDef) {
  const def = typeof auraDef === 'string' ? getAura(auraDef) : (auraDef || BUILTIN_AURAS.default);
  const toDecls = (map) => Object.entries(map).map(([k, v]) => `  ${k}: ${v};`).join('\n');
  return [
    `:host([data-aura="${def.id}"][data-theme="light"]),`,
    `.aether-console[data-aura="${def.id}"][data-theme="light"],`,
    `.aether-island-morph-shell[data-aura="${def.id}"][data-theme="light"],`,
    `.console[data-aura="${def.id}"][data-theme="light"],`,
    `.aether-ball[data-aura="${def.id}"][data-theme="light"] {`,
    toDecls(def.light),
    '}',
    `:host([data-aura="${def.id}"][data-theme="dark"]),`,
    `.aether-console[data-aura="${def.id}"][data-theme="dark"],`,
    `.aether-island-morph-shell[data-aura="${def.id}"][data-theme="dark"],`,
    `.console[data-aura="${def.id}"][data-theme="dark"],`,
    `.aether-ball[data-aura="${def.id}"][data-theme="dark"] {`,
    toDecls(def.dark),
    '}'
  ].join('\n');
}
