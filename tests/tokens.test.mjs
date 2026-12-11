import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

import { renderThemeTokens } from '../scripts/render-theme.mjs';

const frozen = JSON.parse(fs.readFileSync(new URL('./contracts/tokens-frozen.json', import.meta.url), 'utf8'));
const structure = fs.readFileSync(new URL('../src/styles/structure.css', import.meta.url), 'utf8');
const normalize = (value) => value.replace(/\s+/g, ' ').replace(/\s*,\s*/g, ', ').trim();

function parseTokenBlocks(css) {
  const blocks = css.split('/* ---------- ').slice(1);
  const parsed = {};
  for (const block of blocks) {
    const title = block.slice(0, block.indexOf(' ---------- */'));
    const mode = /Light/.test(title) ? 'light' : 'dark';
    const body = block.slice(block.indexOf('{') + 1, block.lastIndexOf('}'));
    const declarations = {};
    for (const match of body.matchAll(/(--aether-[a-z0-9-]+|color-scheme):\s*([\s\S]*?);/g)) {
      if (match[1].startsWith('--aether-aura-')) continue;
      declarations[match[1]] = normalize(match[2]);
    }
    parsed[mode] = declarations;
  }
  return parsed;
}

test('generated colour tokens match the frozen Iris/Amber contract', () => {
  for (const theme of ['iris', 'amber']) {
    const parsed = parseTokenBlocks(renderThemeTokens(theme));
    assert.deepEqual(parsed.light, frozen.themes[theme].light, `${theme} light`);
    assert.deepEqual(parsed.dark, frozen.themes[theme].dark, `${theme} dark`);
    assert.equal(Object.keys(parsed.light).length, 34, `${theme} light token count`);
  }
});

test('structural tokens stay theme-neutral and keep aura definitions', () => {
  assert.match(structure, /--aether-window-shadow/);
  assert.match(structure, /--aether-island-shadow/);
  assert.match(structure, /--aether-aura-spectrum/);
  assert.doesNotMatch(structure, /--aether-text:/);
  assert.doesNotMatch(structure, /--aether-accent:/);
});
