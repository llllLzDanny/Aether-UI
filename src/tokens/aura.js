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
        'conic-gradient(from 0deg, #f472b6 0deg, #c084fc 72deg, #4f86f7 156deg, #38bdf8 228deg, #818cf8 300deg, #f472b6 360deg)',
      '--aether-aura-glow':
        'radial-gradient(ellipse at 30% 50%, rgba(79, 134, 247, .42), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(244, 114, 182, .34), transparent 65%)'
    },
    dark: {
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #f472b6 0deg, #c084fc 72deg, #60a5fa 156deg, #38bdf8 228deg, #818cf8 300deg, #f472b6 360deg)',
      '--aether-aura-glow':
        'radial-gradient(ellipse at 30% 50%, rgba(96, 165, 250, .44), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(236, 72, 153, .36), transparent 65%)'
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
