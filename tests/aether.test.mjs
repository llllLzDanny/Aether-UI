import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  BUILTIN_THEMES,
  registerTheme,
  getTheme,
  listThemes,
  renderThemeCSS,
  normalizeMode,
  resolveMode,
  createModeController,
  sampleIslandSpring,
  sampleSpringFrames,
  computeDepthTravel,
  animateDepthTransition
} from '../src/index.js';

const root = fileURLToPath(new URL('../', import.meta.url));

test('built-in themes expose iris (Aether Iris) and amber (Aether Amber) with matching token keys', () => {
  assert.ok(BUILTIN_THEMES.iris);
  assert.ok(BUILTIN_THEMES.amber);
  assert.equal(BUILTIN_THEMES.iris.name, 'Aether Iris');
  assert.equal(BUILTIN_THEMES.amber.name, 'Aether Amber');

  const irisLightKeys = Object.keys(BUILTIN_THEMES.iris.light).sort();
  const amberLightKeys = Object.keys(BUILTIN_THEMES.amber.light).sort();
  const irisDarkKeys = Object.keys(BUILTIN_THEMES.iris.dark).sort();
  const amberDarkKeys = Object.keys(BUILTIN_THEMES.amber.dark).sort();

  assert.deepEqual(irisLightKeys, amberLightKeys);
  assert.deepEqual(irisDarkKeys, amberDarkKeys);
  assert.deepEqual(irisLightKeys, irisDarkKeys);
});

test('registerTheme extends theme registry without altering geometry', () => {
  const emerald = registerTheme('emerald', {
    name: 'Aether Emerald',
    label: '翡翠青翠',
    light: { '--aether-accent': '#10b981' },
    dark: { '--aether-accent': '#34d399' }
  });
  assert.equal(getTheme('emerald').id, 'emerald');
  assert.equal(getTheme('emerald').light['--aether-accent'], '#10b981');
  assert.ok(listThemes().some((t) => t.id === 'emerald'));
  const css = renderThemeCSS(emerald);
  assert.match(css, /data-aether-theme="emerald"\]\[data-theme="light"/);
  assert.match(css, /data-aether-theme="emerald"\]\[data-theme="dark"/);
});

test('mode controller supports light, dark, and system resolution', () => {
  assert.equal(normalizeMode('light'), 'light');
  assert.equal(normalizeMode('dark'), 'dark');
  assert.equal(normalizeMode('system'), 'system');
  assert.equal(normalizeMode('invalid'), 'light');

  assert.equal(resolveMode('light'), 'light');
  assert.equal(resolveMode('dark'), 'dark');
  assert.equal(resolveMode('system', () => ({ matches: true })), 'dark');
  assert.equal(resolveMode('system', () => ({ matches: false })), 'light');

  const events = [];
  const ctrl = createModeController('light', (e) => events.push(e));
  assert.equal(ctrl.getMode(), 'light');
  ctrl.setMode('dark');
  assert.equal(ctrl.getResolved(), 'dark');
  ctrl.cycle();
  assert.equal(ctrl.getMode(), 'system');
  assert.equal(events.length, 2);
  ctrl.destroy();
});

test('spring physics sampler caches immutable frames and settles cleanly', () => {
  const a = sampleIslandSpring(340, 24, 22);
  const b = sampleIslandSpring(340, 24, 22);
  assert.strictEqual(a, b);
  assert.equal(a.values[0], 0);
  assert.equal(a.values.at(-1), 1);

  const btn = sampleSpringFrames(260, 12, 0.94, 1);
  assert.equal(btn.frames.at(-1), 1);
  assert.ok(btn.duration > 200);

  assert.equal(computeDepthTravel(100), 72);
  assert.equal(computeDepthTravel(500), 140);
  assert.equal(computeDepthTravel(2000), 260);
});

test('dist build artifacts exist and export expected public API', async () => {
  for (const file of ['aether-tokens.css', 'aether-ui.css', 'aether-ui.esm.js', 'aether-ui.iife.js']) {
    assert.ok(fs.existsSync(path.join(root, 'dist', file)), `missing dist/${file}`);
  }
  const esm = await import('../dist/aether-ui.esm.js');
  assert.equal(typeof esm.createAetherConsole, 'function');
  assert.equal(typeof esm.createWindowMorphController, 'function');
  assert.equal(typeof esm.captureResponsiveMotion, 'function');
  assert.equal(typeof esm.animateReorder, 'function');
  assert.equal(typeof esm.installOverlayScrollbar, 'function');
  assert.equal(typeof esm.registerTheme, 'function');
  assert.equal(typeof esm.createModeController, 'function');
  assert.ok(esm.AETHER_CSS.includes('--aether-aura-spectrum'));
  assert.ok(esm.AETHER_CSS.includes('border-radius: 27px !important'));
  assert.ok(!esm.AETHER_CSS.includes('Gemini'));
});

test('animateDepthTransition never accumulates duplicate pages on rapid repeated navigation', async () => {
  function makeNode(name) {
    const attrs = new Map();
    const node = {
      name,
      style: {},
      parent: null,
      setAttribute(k, v) { attrs.set(k, String(v)); },
      getAttribute(k) { return attrs.get(k); },
      hasAttribute(k) { return attrs.has(k); },
      remove() {
        if (!this.parent) return;
        const idx = this.parent.children.indexOf(this);
        if (idx >= 0) this.parent.children.splice(idx, 1);
        this.parent = null;
      },
      animate() {
        let resolve;
        const finished = new Promise((r) => { resolve = r; });
        return {
          finished,
          cancel() { resolve(); }
        };
      }
    };
    return node;
  }

  const stage = {
    clientWidth: 720,
    children: [],
    get firstElementChild() { return this.children[0] || null; },
    get lastElementChild() { return this.children[this.children.length - 1] || null; },
    append(n) { n.parent = this; this.children.push(n); },
    replaceChildren(n) {
      for (const c of this.children) c.parent = null;
      this.children = [];
      this.append(n);
    },
    querySelectorAll(sel) {
      if (sel === '[data-aether-exiting]') return this.children.filter((c) => c.hasAttribute('data-aether-exiting'));
      return [];
    }
  };

  for (let i = 1; i <= 15; i++) {
    animateDepthTransition(stage, makeNode(`page-${i}`), { direction: i % 2 ? 1 : -1 });
    assert.ok(stage.children.length <= 2, `step ${i} leaked children: ${stage.children.length}`);
    const active = stage.children.filter((c) => !c.hasAttribute('data-aether-exiting'));
    assert.equal(active.length, 1);
    assert.equal(active[0].name, `page-${i}`);
  }
});

test('1.3 public widgets are exposed by source and standalone bundle', async () => {
  const source=await import('../src/index.js'), bundle=await import('../dist/aether-ui.esm.js');
  for(const name of ['createVirtualQueue','createIncrementalLog','setConditionalVisible','setConditionalGroup','createDateRangePicker','createDateTimePicker','createDateTimeRangePicker','createTimePicker','createSegmentedControl','createTaskToolbar']){
    assert.equal(typeof source[name],'function',name);
    assert.equal(typeof bundle[name],'function',name);
  }
  assert.equal(bundle.AETHER_VERSION,'1.3.7');
});

test('virtual queue preserves keyed row identity and limits mounted nodes', async () => {
  const {createVirtualQueue}=await import('../src/components/widgets.js');
  class FakeNode {
    constructor(){this.children=[];this.style={};this.classList={add(){}};this.scrollTop=0;this.clientHeight=180;}
    setAttribute(){} addEventListener(){} removeEventListener(){}
    replaceChildren(...items){this.children.forEach(n=>n.parent=null);this.children=[];for(const n of items){n.parent=this;this.children.push(n);}}
    get nextSibling(){return this.parent?.children[this.parent.children.indexOf(this)+1];}
    after(node){node.remove();node.parent=this.parent;this.parent.children.splice(this.parent.children.indexOf(this)+1,0,node);}
    remove(){if(this.parent){this.parent.children.splice(this.parent.children.indexOf(this),1);this.parent=null;}}
  }
  const oldDoc=globalThis.document,oldCancel=globalThis.cancelAnimationFrame;
  globalThis.document={createElement:()=>new FakeNode()};globalThis.cancelAnimationFrame=()=>{};
  try{
    const el=new FakeNode();const queue=createVirtualQueue(el);
    queue.setItems(Array.from({length:100},(_,id)=>({id,label:String(id)})));
    assert.equal(queue.mounted,100);
    const first=el.children[1];queue.update(1,{label:'updated'});assert.equal(el.children[1],first);
    queue.setItems(Array.from({length:10000},(_,id)=>({id,label:String(id)})));
    assert.equal(queue.size,10000);assert.ok(queue.mounted<=12);
    el.scrollTop=359000;queue.sync();assert.ok(queue.mounted<=18);
    queue.setItems([{id:1}]);assert.equal(queue.mounted,1);queue.destroy();assert.equal(el.children.length,0);
  }finally{globalThis.document=oldDoc;globalThis.cancelAnimationFrame=oldCancel;}
});

test('segmented control uses one thumb and retargets unequal widths', async () => {
  const {createSegmentedControl}=await import('../src/components/widgets.js');
  const old=globalThis.document;
  class SegmentNode{
    constructor(){this.children=[];this.style={};this.attrs={};const set=new Set();this.classList={add:(...x)=>x.forEach(v=>set.add(v)),remove:(...x)=>x.forEach(v=>set.delete(v)),toggle:(x,v)=>v?set.add(x):set.delete(x)};}
    setAttribute(k,v){this.attrs[k]=v;} replaceChildren(...nodes){this.children=nodes;}
    append(node){node.offsetLeft=this.children.length*50;node.offsetTop=3;node.offsetWidth=this.children.length*40;node.offsetHeight=30;this.children.push(node);}
    addEventListener(){} getBoundingClientRect(){return {};}
  }
  globalThis.document={createElement:()=>new SegmentNode()};
  try{
    const root=new SegmentNode();const control=createSegmentedControl(root,[{value:100,label:'100'},{value:10000,label:'10000'}]);
    const thumb=root.children[0];assert.equal(thumb.style.width,'40px');control.select(10000);
    assert.equal(root.children[0],thumb);assert.equal(thumb.style.width,'80px');
    assert.equal(thumb.style.transform,'translate3d(100px,3px,0)');
    assert.equal(root.children[2].attrs['aria-pressed'],'true');control.destroy();assert.equal(root.children.length,0);
  }finally{globalThis.document=old;}
});
