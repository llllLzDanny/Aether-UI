/**
 * Aether UI · Theme Registry
 *
 * Different themes ONLY alter color tokens — geometry, elevation, motion physics,
 * and component anatomy stay 100% consistent across all scripts.
 *
 * Built-in themes:
 * - `iris`  (Aether Iris · 鸢尾蓝粉) — Default pastel iris blue, soft violet, and petal pink theme.
 * - `amber` (Aether Amber · 琥珀暖金) — Warm solar-amber counterpart for general scripts.
 */

export const BUILTIN_THEMES = {
  iris: {
    id: 'iris',
    name: 'Aether Iris',
    label: '鸢尾蓝粉',
    description: 'Pastel iris blue, soft violet, and petal pink over porcelain & midnight-indigo surfaces.',
    light: {
      '--aether-shell-bg':
        'radial-gradient(ellipse 62% 54% at 12% 6%, rgba(147, 197, 253, .24), rgba(147, 197, 253, 0) 68%), ' +
        'radial-gradient(ellipse 58% 50% at 88% 10%, rgba(249, 168, 212, .20), rgba(249, 168, 212, 0) 66%), ' +
        'radial-gradient(ellipse 54% 46% at 84% 92%, rgba(196, 181, 253, .16), rgba(196, 181, 253, 0) 70%), ' +
        '#f3f6fc',
      '--aether-island-bg':
        'radial-gradient(ellipse 70% 120% at 15% 0%, rgba(147, 197, 253, .22), rgba(147, 197, 253, 0) 70%), ' +
        'radial-gradient(ellipse 70% 120% at 85% 100%, rgba(249, 168, 212, .18), rgba(249, 168, 212, 0) 70%), ' +
        'rgba(244, 247, 253, .95)',
      '--aether-stage-bg': '#ffffff',
      '--aether-card-bg': '#f7f9fe',
      '--aether-card-elevated': '#ffffff',
      '--aether-surface-hover': '#eef3fc',
      '--aether-input-bg': '#ffffff',
      '--aether-glass-btn': 'rgba(255, 255, 255, .58)',
      '--aether-glass-btn-hover': 'rgba(255, 255, 255, .86)',
      '--aether-rail-flyout-bg': 'rgba(255, 255, 255, .80)',
      '--aether-primary-grad': 'linear-gradient(135deg, #4f86f7 0%, #7c6cf6 56%, #c084fc 100%)',
      '--aether-primary-ink': '#ffffff',
      '--aether-primary-grad-hover': 'linear-gradient(135deg, #3b76f6 0%, #6d5bf4 56%, #b470fa 100%)',
      '--aether-btn-bg': 'linear-gradient(180deg, #ffffff 0%, #f1f5fc 100%)',
      '--aether-text': '#0f172a',
      '--aether-muted': '#52627a',
      '--aether-muted-2': '#7b8ba3',
      '--aether-hairline': 'rgba(148, 163, 184, .14)',
      '--aether-line': 'rgba(148, 163, 184, .22)',
      '--aether-accent': '#4f86f7',
      '--aether-accent-2': '#9370f8',
      '--aether-accent-3': '#ec4899',
      '--aether-accent-soft': 'rgba(79, 134, 247, .12)',
      '--aether-accent-glow': 'rgba(79, 134, 247, .24)',
      '--aether-shadow-tint': 'rgba(30, 58, 138, .12)',
      '--aether-float-bg': 'linear-gradient(180deg, #eef4ff 0%, #e4edff 100%)',
      '--aether-float-tint': 'rgba(30, 58, 138, .22)',
      '--aether-primary-shadow':
        '0 8px 20px -6px rgba(79, 134, 247, .48), 0 3px 8px -2px rgba(124, 108, 246, .28), inset 0 1px 1px rgba(255, 255, 255, .42)',
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #f472b6 0deg, #c084fc 72deg, #4f86f7 156deg, #38bdf8 228deg, #818cf8 300deg, #f472b6 360deg)',
      '--aether-aura-glow':
        'radial-gradient(ellipse at 30% 50%, rgba(79, 134, 247, .42), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(244, 114, 182, .34), transparent 65%)',
      '--aether-ring-stop-1': '#f472b6',
      '--aether-ring-stop-2': '#38bdf8',
      '--aether-ring-stop-3': '#a855f7',
      '--aether-log-bg': '#151d30',
      '--aether-log-text': '#e2eafc'
    },
    dark: {
      '--aether-shell-bg':
        'radial-gradient(ellipse 62% 54% at 12% 6%, rgba(59, 130, 246, .18), rgba(59, 130, 246, 0) 66%), ' +
        'radial-gradient(ellipse 58% 50% at 88% 12%, rgba(236, 72, 153, .14), rgba(236, 72, 153, 0) 64%), ' +
        'radial-gradient(ellipse 52% 46% at 82% 92%, rgba(139, 92, 246, .15), rgba(139, 92, 246, 0) 68%), ' +
        '#0c1120',
      '--aether-island-bg':
        'radial-gradient(ellipse 70% 120% at 15% 0%, rgba(59, 130, 246, .20), rgba(59, 130, 246, 0) 70%), ' +
        'radial-gradient(ellipse 70% 120% at 85% 100%, rgba(236, 72, 153, .14), rgba(236, 72, 153, 0) 70%), ' +
        'rgba(18, 25, 43, .95)',
      '--aether-stage-bg': '#131a2c',
      '--aether-card-bg': '#182238',
      '--aether-card-elevated': '#1e2a45',
      '--aether-surface-hover': '#233150',
      '--aether-input-bg': '#101728',
      '--aether-glass-btn': 'rgba(255, 255, 255, .07)',
      '--aether-glass-btn-hover': 'rgba(255, 255, 255, .14)',
      '--aether-rail-flyout-bg': 'rgba(19, 26, 44, .82)',
      '--aether-primary-grad': 'linear-gradient(135deg, #4f86f7 0%, #816bf6 56%, #d977e8 100%)',
      '--aether-primary-ink': '#ffffff',
      '--aether-primary-grad-hover': 'linear-gradient(135deg, #6094fa 0%, #927ef8 56%, #e48af0 100%)',
      '--aether-btn-bg': 'linear-gradient(180deg, #212e4a 0%, #19243b 100%)',
      '--aether-text': '#eef4ff',
      '--aether-muted': '#9aa9c4',
      '--aether-muted-2': '#6f809e',
      '--aether-hairline': 'rgba(148, 163, 184, .10)',
      '--aether-line': 'rgba(148, 163, 184, .16)',
      '--aether-accent': '#60a5fa',
      '--aether-accent-2': '#b48bf8',
      '--aether-accent-3': '#f472b6',
      '--aether-accent-soft': 'rgba(96, 165, 250, .14)',
      '--aether-accent-glow': 'rgba(96, 165, 250, .26)',
      '--aether-shadow-tint': 'rgba(0, 0, 0, .56)',
      '--aether-float-bg': 'linear-gradient(180deg, #1d2842 0%, #162036 100%)',
      '--aether-float-tint': 'rgba(0,0,0,.72)',
      '--aether-primary-shadow':
        '0 10px 24px -6px rgba(79, 134, 247, .46), 0 3px 10px -2px rgba(129, 107, 246, .34), inset 0 1px 1px rgba(255, 255, 255, .28)',
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #f472b6 0deg, #c084fc 72deg, #60a5fa 156deg, #38bdf8 228deg, #818cf8 300deg, #f472b6 360deg)',
      '--aether-aura-glow':
        'radial-gradient(ellipse at 30% 50%, rgba(96, 165, 250, .44), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(236, 72, 153, .36), transparent 65%)',
      '--aether-ring-stop-1': '#f472b6',
      '--aether-ring-stop-2': '#38bdf8',
      '--aether-ring-stop-3': '#b48bf8',
      '--aether-log-bg': 'rgba(8, 13, 26, .90)',
      '--aether-log-text': '#dce7fc'
    }
  },

  amber: {
    id: 'amber',
    name: 'Aether Amber',
    label: '琥珀暖金',
    description: 'Soft cream yellow, apricot and warm orange over ivory and warm brown surfaces.',
    light: {
      '--aether-shell-bg':
        'radial-gradient(ellipse 62% 54% at 12% 6%, rgba(255, 244, 207, .26), rgba(255, 244, 207, 0) 68%), ' +
        'radial-gradient(ellipse 58% 50% at 88% 10%, rgba(255, 220, 157, .22), rgba(255, 220, 157, 0) 66%), ' +
        'radial-gradient(ellipse 54% 46% at 84% 92%, rgba(244, 172, 120, .16), rgba(244, 172, 120, 0) 70%), ' +
        '#faf6ef',
      '--aether-island-bg':
        'radial-gradient(ellipse 70% 120% at 15% 0%, rgba(255, 244, 207, .24), rgba(255, 244, 207, 0) 70%), ' +
        'radial-gradient(ellipse 70% 120% at 85% 100%, rgba(244, 172, 120, .18), rgba(244, 172, 120, 0) 70%), ' +
        'rgba(250, 246, 239, .95)',
      '--aether-stage-bg': '#fffdf8',
      '--aether-card-bg': '#fffdf8',
      '--aether-card-elevated': '#fffdf8',
      '--aether-surface-hover': '#f5ecdf',
      '--aether-input-bg': '#fffdf8',
      '--aether-glass-btn': 'rgba(255, 253, 248, .62)',
      '--aether-glass-btn-hover': 'rgba(255, 253, 248, .90)',
      '--aether-rail-flyout-bg': 'rgba(255, 253, 248, .82)',
      '--aether-primary-grad': 'linear-gradient(135deg, #fff4cf 0%, #ffdc9d 56%, #f4ac78 100%)',
      '--aether-primary-ink': '#594332',
      '--aether-primary-grad-hover': 'linear-gradient(135deg, #ffedbd 0%, #ffd28e 56%, #efa16b 100%)',
      '--aether-btn-bg': 'linear-gradient(180deg, #fffdf8 0%, #faf6ef 100%)',
      '--aether-text': '#594332',
      '--aether-muted': '#635342',
      '--aether-muted-2': '#8c7a66',
      '--aether-hairline': '#ecdcc6',
      '--aether-line': '#ecdcc6',
      '--aether-accent': '#a66b35',
      '--aether-accent-2': '#dfad70',
      '--aether-accent-3': '#d48a55',
      '--aether-accent-soft': 'rgba(166, 107, 53, .12)',
      '--aether-accent-glow': 'rgba(255, 220, 157, .24)',
      '--aether-shadow-tint': 'rgba(217, 197, 169, .12)',
      '--aether-float-bg': 'linear-gradient(180deg,color-mix(in srgb,var(--aether-accent) 8%,white),color-mix(in srgb,var(--aether-accent) 15%,white))',
      '--aether-float-tint': 'rgba(217,197,169,.22)',
      '--aether-primary-shadow':
        '0 8px 20px -6px rgba(255, 220, 157, .46), 0 3px 8px -2px rgba(244, 172, 120, .30), inset 0 1px 1px rgba(255, 255, 255, .44)',
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #f4ac78 0deg, #ffdc9d 78deg, #fff4cf 156deg, #fff4cf 228deg, #ffdc9d 300deg, #f4ac78 360deg)',
      '--aether-aura-glow':
        'radial-gradient(ellipse at 30% 50%, rgba(255, 220, 157, .42), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(244, 172, 120, .32), transparent 65%)',
      '--aether-ring-stop-1': '#f4ac78',
      '--aether-ring-stop-2': '#fff4cf',
      '--aether-ring-stop-3': '#ffdc9d',
      '--aether-log-bg': '#302a24',
      '--aether-log-text': '#f2e6d5'
    },
    dark: {
      '--aether-shell-bg':
        'radial-gradient(ellipse 62% 54% at 12% 6%, rgba(243, 205, 152, .17), rgba(243, 205, 152, 0) 66%), ' +
        'radial-gradient(ellipse 58% 50% at 88% 12%, rgba(230, 165, 109, .13), rgba(230, 165, 109, 0) 64%), ' +
        'radial-gradient(ellipse 52% 46% at 82% 92%, rgba(230, 165, 109, .14), rgba(230, 165, 109, 0) 68%), ' +
        '#24211d',
      '--aether-island-bg':
        'radial-gradient(ellipse 70% 120% at 15% 0%, rgba(243, 205, 152, .20), rgba(243, 205, 152, 0) 70%), ' +
        'radial-gradient(ellipse 70% 120% at 85% 100%, rgba(230, 165, 109, .14), rgba(230, 165, 109, 0) 70%), ' +
        'rgba(36, 33, 29, .95)',
      '--aether-stage-bg': '#302a24',
      '--aether-card-bg': '#302a24',
      '--aether-card-elevated': '#393129',
      '--aether-surface-hover': '#443a30',
      '--aether-input-bg': '#393129',
      '--aether-glass-btn': 'rgba(242, 230, 213, .07)',
      '--aether-glass-btn-hover': 'rgba(242, 230, 213, .14)',
      '--aether-rail-flyout-bg': 'rgba(36, 33, 29, .84)',
      '--aether-primary-grad': 'linear-gradient(135deg, #65503b 0%, #a4784d 56%, #c58a56 100%)',
      '--aether-primary-ink': '#ffffff',
      '--aether-primary-grad-hover': 'linear-gradient(135deg, #735b43 0%, #af8052 56%, #d49a66 100%)',
      '--aether-btn-bg': 'linear-gradient(180deg, #393129 0%, #302a24 100%)',
      '--aether-text': '#f2e6d5',
      '--aether-muted': '#bfb09c',
      '--aether-muted-2': '#8f7f6b',
      '--aether-hairline': 'rgba(217, 197, 169, .11)',
      '--aether-line': 'rgba(217, 197, 169, .18)',
      '--aether-accent': '#f3cd98',
      '--aether-accent-2': '#e6a56d',
      '--aether-accent-3': '#c58a56',
      '--aether-accent-soft': 'rgba(243, 205, 152, .14)',
      '--aether-accent-glow': 'rgba(243, 205, 152, .26)',
      '--aether-shadow-tint': 'rgba(0, 0, 0, .60)',
      '--aether-float-bg': 'linear-gradient(180deg,var(--aether-card-elevated),var(--aether-card-bg))',
      '--aether-float-tint': 'rgba(0,0,0,.72)',
      '--aether-primary-shadow':
        '0 10px 24px -6px rgba(243, 205, 152, .44), 0 3px 10px -2px rgba(230, 165, 109, .34), inset 0 1px 1px rgba(255, 255, 255, .26)',
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #c58a56 0deg, #e6a56d 78deg, #f3cd98 156deg, #f3cd98 228deg, #e6a56d 300deg, #c58a56 360deg)',
      '--aether-aura-glow':
        'radial-gradient(ellipse at 30% 50%, rgba(243, 205, 152, .42), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(230, 165, 109, .34), transparent 65%)',
      '--aether-ring-stop-1': '#c58a56',
      '--aether-ring-stop-2': '#f3cd98',
      '--aether-ring-stop-3': '#e6a56d',
      '--aether-log-bg': 'rgba(36, 33, 29, .92)',
      '--aether-log-text': '#f2e6d5'
    }
  }
};

const customThemes = new Map();

export function registerTheme(id, definition) {
  if (!id || typeof id !== 'string') throw new TypeError('Aether UI: theme id must be a non-empty string');
  if (!definition?.light || !definition?.dark) {
    throw new TypeError(`Aether UI: theme "${id}" must provide both light and dark token maps`);
  }
  const normalized = {
    id,
    name: definition.name || `Aether ${id.charAt(0).toUpperCase()}${id.slice(1)}`,
    label: definition.label || id,
    description: definition.description || '',
    light: { ...BUILTIN_THEMES.iris.light, ...definition.light },
    dark: { ...BUILTIN_THEMES.iris.dark, ...definition.dark }
  };
  customThemes.set(id, normalized);
  return normalized;
}

export function getTheme(id = 'iris') {
  return customThemes.get(id) || BUILTIN_THEMES[id] || BUILTIN_THEMES.iris;
}

export function listThemes() {
  return [...Object.values(BUILTIN_THEMES), ...customThemes.values()];
}

export function renderThemeCSS(themeDef) {
  const toDecls = (map) => Object.entries(map).map(([k, v]) => `  ${k}: ${v};`).join('\n');
  return [
    `:host([data-aether-theme="${themeDef.id}"][data-theme="light"]),`,
    `.aether-console[data-aether-theme="${themeDef.id}"][data-theme="light"],`,
    `.console[data-aether-theme="${themeDef.id}"][data-theme="light"] {`,
    toDecls(themeDef.light),
    '}',
    `:host([data-aether-theme="${themeDef.id}"][data-theme="dark"]),`,
    `.aether-console[data-aether-theme="${themeDef.id}"][data-theme="dark"],`,
    `.console[data-aether-theme="${themeDef.id}"][data-theme="dark"] {`,
    toDecls(themeDef.dark),
    '}'
  ].join('\n');
}
