/**
 * Aether UI · contrast gate.
 *
 * Iris is the frozen Console baseline: its ratios may not change at all.
 * Amber is gated on WCAG 2.1 AA (4.5:1) for every text/accent pair.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const { BUILTIN_THEMES } = await import('../src/tokens/themes.js');
const baseline = JSON.parse(fs.readFileSync(path.join(root, 'tests/contracts/iris-contrast-baseline.json'), 'utf8'));

const channel = (value) => {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex) => {
  const body = hex.replace('#', '');
  const full = body.length === 3 ? [...body].map((c) => c + c).join('') : body;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const firstHex = (value) => value.match(/#[0-9a-fA-F]{6}/)?.[0] || '#ffffff';

const pairsFor = (theme) => ({
  text: ratio(theme['--aether-text'], theme['--aether-stage-bg']),
  muted: ratio(theme['--aether-muted'], theme['--aether-stage-bg']),
  muted2: ratio(theme['--aether-muted-2'], theme['--aether-stage-bg']),
  accent: ratio(theme['--aether-accent'], theme['--aether-stage-bg']),
  primaryText: ratio(theme['--aether-primary-ink'], firstHex(theme['--aether-primary-grad']))
});

const problems = [];
const amberMin = 4.5;

for (const mode of ['light', 'dark']) {
  const iris = pairsFor(BUILTIN_THEMES.iris[mode]);
  for (const [name, value] of Object.entries(iris)) {
    const frozen = baseline.ratios[mode][name];
    if (Math.abs(Math.round(value * 100) / 100 - frozen) > 0.01) {
      problems.push(`iris ${mode} ${name}: ${value.toFixed(2)} != frozen baseline ${frozen}`);
    }
  }
  const amber = pairsFor(BUILTIN_THEMES.amber[mode]);
  for (const [name, value] of Object.entries(amber)) {
    if (value < amberMin) problems.push(`amber ${mode} ${name}: ${value.toFixed(2)} < ${amberMin}`);
  }
  console.log(`iris  ${mode}: ` + Object.entries(iris).map(([k, v]) => `${k} ${v.toFixed(2)}`).join(', '));
  console.log(`amber ${mode}: ` + Object.entries(amber).map(([k, v]) => `${k} ${v.toFixed(2)}`).join(', '));
}

if (problems.length) {
  console.error('check:contrast failed\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log('check:contrast ok (iris frozen, amber >= 4.5)');
