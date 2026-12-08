/**
 * Aether UI · Theme Registry
 *
 * Different themes ONLY alter color tokens — geometry, elevation, motion physics,
 * and component anatomy stay 100% consistent across all scripts.
 *
 * Built-in themes:
 * - `iris`  (Aether Iris · 鸢尾蓝粉) — Default theme, powering Douyin LaiKe Ops Console.
 * - `amber` (Aether Amber · 琥珀暖金) — Warm solar-amber counterpart for general scripts.
 */

export const BUILTIN_THEMES = {
  iris: {
    id: 'iris',
    name: 'Aether Iris',
    label: '鸢尾蓝粉',
    description: 'Gemini-inspired pastel iris blue, soft violet, and petal pink over porcelain & midnight-indigo surfaces.',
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
    description: 'Warm honey amber, solar tangerine, and soft coral-rose over warm ivory & obsidian-espresso surfaces.',
    light: {
      '--aether-shell-bg':
        'radial-gradient(ellipse 62% 54% at 12% 6%, rgba(252, 211, 77, .26), rgba(252, 211, 77, 0) 68%), ' +
        'radial-gradient(ellipse 58% 50% at 88% 10%, rgba(253, 186, 116, .22), rgba(253, 186, 116, 0) 66%), ' +
        'radial-gradient(ellipse 54% 46% at 84% 92%, rgba(253, 164, 175, .16), rgba(253, 164, 175, 0) 70%), ' +
        '#fcf8f2',
      '--aether-island-bg':
        'radial-gradient(ellipse 70% 120% at 15% 0%, rgba(252, 211, 77, .24), rgba(252, 211, 77, 0) 70%), ' +
        'radial-gradient(ellipse 70% 120% at 85% 100%, rgba(253, 164, 175, .18), rgba(253, 164, 175, 0) 70%), ' +
        'rgba(253, 249, 243, .95)',
      '--aether-stage-bg': '#fffdfa',
      '--aether-card-bg': '#faf4eb',
      '--aether-card-elevated': '#ffffff',
      '--aether-surface-hover': '#f5ecdf',
      '--aether-input-bg': '#ffffff',
      '--aether-glass-btn': 'rgba(255, 253, 249, .62)',
      '--aether-glass-btn-hover': 'rgba(255, 253, 249, .90)',
      '--aether-rail-flyout-bg': 'rgba(255, 252, 247, .82)',
      '--aether-primary-grad': 'linear-gradient(135deg, #f59e0b 0%, #f97316 56%, #fb7185 100%)',
      '--aether-primary-grad-hover': 'linear-gradient(135deg, #d97706 0%, #ea580c 56%, #f43f5e 100%)',
      '--aether-btn-bg': 'linear-gradient(180deg, #ffffff 0%, #f7efe3 100%)',
      '--aether-text': '#1c150e',
      '--aether-muted': '#635342',
      '--aether-muted-2': '#8c7a66',
      '--aether-hairline': 'rgba(146, 114, 78, .15)',
      '--aether-line': 'rgba(146, 114, 78, .22)',
      '--aether-accent': '#d97706',
      '--aether-accent-2': '#ea580c',
      '--aether-accent-3': '#f43f5e',
      '--aether-accent-soft': 'rgba(217, 119, 6, .12)',
      '--aether-accent-glow': 'rgba(245, 158, 11, .24)',
      '--aether-shadow-tint': 'rgba(120, 68, 18, .12)',
      '--aether-primary-shadow':
        '0 8px 20px -6px rgba(245, 158, 11, .46), 0 3px 8px -2px rgba(249, 115, 22, .30), inset 0 1px 1px rgba(255, 255, 255, .44)',
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #fb7185 0deg, #f97316 78deg, #f59e0b 156deg, #fde047 228deg, #fb923c 300deg, #fb7185 360deg)',
      '--aether-aura-glow':
        'radial-gradient(ellipse at 30% 50%, rgba(245, 158, 11, .42), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(251, 113, 133, .32), transparent 65%)',
      '--aether-ring-stop-1': '#fb7185',
      '--aether-ring-stop-2': '#fbbf24',
      '--aether-ring-stop-3': '#f97316',
      '--aether-log-bg': '#211912',
      '--aether-log-text': '#f7ebd8'
    },
    dark: {
      '--aether-shell-bg':
        'radial-gradient(ellipse 62% 54% at 12% 6%, rgba(245, 158, 11, .17), rgba(245, 158, 11, 0) 66%), ' +
        'radial-gradient(ellipse 58% 50% at 88% 12%, rgba(251, 113, 133, .13), rgba(251, 113, 133, 0) 64%), ' +
        'radial-gradient(ellipse 52% 46% at 82% 92%, rgba(249, 115, 22, .14), rgba(249, 115, 22, 0) 68%), ' +
        '#16110b',
      '--aether-island-bg':
        'radial-gradient(ellipse 70% 120% at 15% 0%, rgba(245, 158, 11, .20), rgba(245, 158, 11, 0) 70%), ' +
        'radial-gradient(ellipse 70% 120% at 85% 100%, rgba(251, 113, 133, .14), rgba(251, 113, 133, 0) 70%), ' +
        'rgba(30, 23, 16, .95)',
      '--aether-stage-bg': '#1e1710',
      '--aether-card-bg': '#261e15',
      '--aether-card-elevated': '#2f251a',
      '--aether-surface-hover': '#382c1f',
      '--aether-input-bg': '#18120c',
      '--aether-glass-btn': 'rgba(255, 248, 235, .07)',
      '--aether-glass-btn-hover': 'rgba(255, 248, 235, .14)',
      '--aether-rail-flyout-bg': 'rgba(30, 23, 16, .84)',
      '--aether-primary-grad': 'linear-gradient(135deg, #f59e0b 0%, #fb923c 56%, #fb7185 100%)',
      '--aether-primary-grad-hover': 'linear-gradient(135deg, #fbbf24 0%, #fdba74 56%, #fda4af 100%)',
      '--aether-btn-bg': 'linear-gradient(180deg, #34291d 0%, #271f16 100%)',
      '--aether-text': '#fdf6ec',
      '--aether-muted': '#bfb09c',
      '--aether-muted-2': '#8f7f6b',
      '--aether-hairline': 'rgba(217, 179, 130, .11)',
      '--aether-line': 'rgba(217, 179, 130, .18)',
      '--aether-accent': '#fbbf24',
      '--aether-accent-2': '#fb923c',
      '--aether-accent-3': '#fb7185',
      '--aether-accent-soft': 'rgba(251, 191, 36, .14)',
      '--aether-accent-glow': 'rgba(251, 191, 36, .26)',
      '--aether-shadow-tint': 'rgba(0, 0, 0, .60)',
      '--aether-primary-shadow':
        '0 10px 24px -6px rgba(245, 158, 11, .44), 0 3px 10px -2px rgba(249, 115, 22, .34), inset 0 1px 1px rgba(255, 255, 255, .26)',
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #fb7185 0deg, #fb923c 78deg, #fbbf24 156deg, #fde047 228deg, #f97316 300deg, #fb7185 360deg)',
      '--aether-aura-glow':
        'radial-gradient(ellipse at 30% 50%, rgba(251, 191, 36, .42), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(251, 113, 133, .34), transparent 65%)',
      '--aether-ring-stop-1': '#fb7185',
      '--aether-ring-stop-2': '#fde047',
      '--aether-ring-stop-3': '#fb923c',
      '--aether-log-bg': 'rgba(18, 13, 9, .92)',
      '--aether-log-text': '#f5e8d4'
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
