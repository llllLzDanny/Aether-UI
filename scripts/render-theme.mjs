/**
 * Renders the per-theme colour blocks from src/tokens/themes.js.
 * themes.css is no longer hand-maintained: this module is the single source for
 * the generated declarations, while structure.css owns the mode-aware structural
 * tokens (shadows, glass, aura fallbacks) that do not change per palette.
 */
import { BUILTIN_THEMES, STRUCTURE_THEME_OVERRIDES } from '../src/tokens/themes.js';

const BALL = (theme, mode) => `.aether-ball[data-aether-theme="${theme}"][data-theme="${mode}"]`;
const CONSOLE = (theme, mode) => `.aether-console[data-aether-theme="${theme}"][data-theme="${mode}"]`;
const ISLAND = (theme, mode) => `.aether-island-morph-shell[data-aether-theme="${theme}"][data-theme="${mode}"]`;
const LEGACY_CONSOLE = (theme, mode) => `.console[data-aether-theme="${theme}"][data-theme="${mode}"]`;

const SELECTORS = {
  iris: {
    light: [
      ':host',
      `:host([data-aether-theme="iris"][data-theme="light"])`,
      CONSOLE('iris', 'light'),
      '.aether-console[data-theme="light"]',
      ISLAND('iris', 'light'),
      LEGACY_CONSOLE('iris', 'light'),
      '.console[data-theme="light"]',
      BALL('iris', 'light')
    ],
    dark: [
      `:host([data-aether-theme="iris"][data-theme="dark"])`,
      CONSOLE('iris', 'dark'),
      '.aether-console[data-theme="dark"]',
      ISLAND('iris', 'dark'),
      LEGACY_CONSOLE('iris', 'dark'),
      '.console[data-theme="dark"]',
      BALL('iris', 'dark')
    ]
  },
  amber: {
    light: [
      `:host([data-aether-theme="amber"][data-theme="light"])`,
      CONSOLE('amber', 'light'),
      ISLAND('amber', 'light'),
      LEGACY_CONSOLE('amber', 'light'),
      BALL('amber', 'light')
    ],
    dark: [
      `:host([data-aether-theme="amber"][data-theme="dark"])`,
      CONSOLE('amber', 'dark'),
      ISLAND('amber', 'dark'),
      LEGACY_CONSOLE('amber', 'dark'),
      BALL('amber', 'dark')
    ]
  }
};

const TITLES = {
  iris: { light: 'Default / Aether Iris (鸢尾蓝粉) — Light', dark: 'Aether Iris (鸢尾蓝粉) — Dark' },
  amber: { light: 'Aether Amber (琥珀暖金) — Light', dark: 'Aether Amber (琥珀暖金) — Dark' }
};

export function renderThemeTokens(themeId) {
  const definition = BUILTIN_THEMES[themeId];
  if (!definition) throw new Error(`Unknown theme: ${themeId}`);
  return ['light', 'dark'].map((mode) => [
    `/* ---------- ${TITLES[themeId][mode]} ---------- */`,
    SELECTORS[themeId][mode].join(',\n') + ' {',
    ...Object.entries(definition[mode]).map(([key, value]) => `  ${key}: ${value};`),
    `  color-scheme: ${mode};`,
    '}'
  ].join('\n')).join('\n\n');
}

export function renderThemeStructureOverrides(themeId) {
  const overrides = STRUCTURE_THEME_OVERRIDES[themeId];
  if (!overrides) return '';
  return ['light', 'dark'].map((mode) => {
    const tokens = overrides[mode];
    if (!tokens || !Object.keys(tokens).length) return '';
    return [
      `/* ---------- ${TITLES[themeId][mode]} — Structural Overrides ---------- */`,
      SELECTORS[themeId][mode].join(',\n') + ' {',
      ...Object.entries(tokens).map(([key, value]) => `  ${key}: ${value};`),
      '}'
    ].join('\n');
  }).filter(Boolean).join('\n\n');
}
