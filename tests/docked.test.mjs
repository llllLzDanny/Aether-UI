import assert from 'node:assert/strict';
import {test} from 'node:test';
import {renderDockedShell} from '../src/shell/docked.js';

const icon = (name) => `<svg data-icon="${name}"></svg>`;
const base = {
  version: '1.2.3', author: 'Tester', icon,
  brand: { eyebrow: 'Eyebrow', name: 'Name', title: 'Home' },
  shortcuts: [{ id: 'liveBtn', label: 'Live', title: 'Open live' }],
  ball: { label: 'Ball', title: 'Open console' }
};

test('docked shell keeps the host DOM contract', () => {
  const html = renderDockedShell({ ...base, layout: 'large', open: true });
  for (const id of ['console', 'toolMenu', 'nav', 'topbar', 'content', 'contentScrollbar', 'floatingActions', 'ball', 'toasts']) {
    assert.match(html, new RegExp(`id="${id}"`), `missing #${id}`);
  }
  assert.match(html, /data-layout="large"/);
  assert.doesNotMatch(html, /portrait/);
});

test('docked shell maps layout, open state, brand and shortcuts', () => {
  const html = renderDockedShell({ ...base, layout: 'small', open: false, themeId: 'amber' });
  assert.match(html, /class="console portrait compact-layout"/);
  assert.match(html, /data-layout="small"/);
  assert.match(html, /data-aether-theme="amber"/);
  assert.match(html, / hidden/);
  assert.match(html, /Eyebrow/);
  assert.match(html, /Name/);
  assert.match(html, /data-icon="logo"/);
  assert.match(html, /id="liveBtn"[^>]*>Live</);
  assert.match(html, /data-icon="moon"/);
  assert.doesNotMatch(html, /life\.douyin\.com|lkIslandGrad|lkBallGrad/);
});

test('docked shell accepts custom statusText and gradient ids', () => {
  const html = renderDockedShell({
    ...base,
    statusText: 'example.com 已连接',
    islandGradientId: 'customIslandGrad',
    ballGradientId: 'customBallGrad'
  });
  assert.match(html, /example\.com 已连接/);
  assert.match(html, /id="customIslandGrad"/);
  assert.match(html, /id="customBallGrad"/);
});

test('dist ESM bundle exports shared shell controllers', async () => {
  const bundle = await import('../dist/iris/aether-ui.esm.js');
  for (const name of ['installAuraDialogs', 'createNavSlider', 'installHomeBarGesture', 'createLayoutCycler', 'installTitleLayoutCycle']) {
    assert.equal(typeof bundle[name], 'function', `missing dist export ${name}`);
  }
});

test('docked shell uses the provided gradients and copy', () => {
  const html = renderDockedShell({
    ...base,
    islandGradient: ['#111111', '#222222', '#333333'],
    ballGradient: ['#111111', '#222222', '#333333', '#444444'],
    logDock: { label: 'Logs', hint: 'Live' },
    floating: { toTop: 'Top', resume: 'Resume', pause: 'Pause' }
  });
  assert.match(html, /stop-color="#111111"/);
  assert.match(html, /stop-color="#444444"/);
  assert.match(html, />Top</);
  assert.match(html, /Resume/);
  assert.match(html, /Pause/);
});

test('mount helper renders and resolves the shell refs', async () => {
  const {mountDockedShell} = await import('../src/shell/docked.js');
  const nodes = new Map([['console', {}], ['nav', {}], ['content', {}], ['ball', {}]]);
  const shadow = {
    set innerHTML(value) { this.html = value; },
    getElementById: (id) => nodes.get(id) || null
  };
  const refs = mountDockedShell(shadow, { refs: { consoleEl: 'console', navEl: 'nav', contentEl: 'content', ballEl: 'ball' }, ...base });
  assert.match(shadow.html, /id="console"/);
  assert.equal(refs.consoleEl, nodes.get('console'));
  assert.equal(refs.ballEl, nodes.get('ball'));
});
