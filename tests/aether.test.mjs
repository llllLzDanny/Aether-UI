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
const pkgVersion = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version;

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
  for (const theme of ['iris', 'amber']) for (const file of ['aether-tokens.css', 'aether-ui.css', 'aether-ui.esm.js', 'aether-ui.iife.js', 'manifest.json']) {
    assert.ok(fs.existsSync(path.join(root, 'dist', theme, file)), `missing dist/${theme}/${file}`);
  }
  const esm = await import('../dist/iris/aether-ui.esm.js');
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

test('theme builds are self-contained and clamp requests for the other palette', async () => {
  const iris = await import('../dist/iris/aether-ui.esm.js');
  const amber = await import('../dist/amber/aether-ui.esm.js');
  assert.deepEqual(iris.AETHER_BUILT_THEMES, ['iris']);
  assert.equal(iris.DEFAULT_THEME, 'iris');
  assert.equal(amber.DEFAULT_THEME, 'amber');
  assert.deepEqual(amber.AETHER_BUILT_THEMES, ['amber']);
  assert.deepEqual(iris.listThemes().map((theme) => theme.id), ['iris']);
  assert.deepEqual(amber.listThemes().map((theme) => theme.id), ['amber']);
  assert.equal(iris.getTheme('amber').id, 'iris');
  assert.equal(amber.getTheme('iris').id, 'amber');
  assert.match(iris.AETHER_CSS, /Aether Iris/);
  assert.doesNotMatch(iris.AETHER_CSS, /Aether Amber/);
  assert.match(amber.AETHER_CSS, /Aether Amber/);
  assert.doesNotMatch(amber.AETHER_CSS, /Aether Iris/);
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
  const source=await import('../src/index.js'), bundle=await import('../dist/iris/aether-ui.esm.js');
  for(const name of ['createVirtualQueue','createIncrementalLog','setConditionalVisible','setConditionalGroup','createDateRangePicker','createDateTimePicker','createDateTimeRangePicker','createTimePicker','createSegmentedControl','createTaskToolbar']){
    assert.equal(typeof source[name],'function',name);
    assert.equal(typeof bundle[name],'function',name);
  }
  assert.equal(bundle.AETHER_VERSION,pkgVersion);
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
  const oldDoc=globalThis.document,oldCancel=globalThis.cancelAnimationFrame,oldRAF=globalThis.requestAnimationFrame;
  globalThis.document={createElement:()=>new FakeNode()};globalThis.cancelAnimationFrame=()=>{};globalThis.requestAnimationFrame=()=>1;
  try{
    const el=new FakeNode();let keyReads=0;const queue=createVirtualQueue(el,{key(item){keyReads++;return item.id;}});
    queue.setItems(Array.from({length:100},(_,id)=>({id,label:String(id)})));
    assert.equal(queue.mounted,100);
    const first=el.children[1];queue.update(1,{label:'updated'});assert.equal(el.children[1],first);
    queue.setItems(Array.from({length:10000},(_,id)=>({id,label:String(id)})));
    assert.equal(queue.size,10000);assert.ok(queue.mounted<=12);
    keyReads=0;queue.update(9999,{label:"offscreen update"});assert.ok(keyReads<=2);
    el.scrollTop=359000;queue.sync();assert.ok(queue.mounted<=18);
    queue.setItems([{id:1}]);assert.equal(queue.mounted,1);queue.destroy();assert.equal(el.children.length,0);
    const variable=createVirtualQueue(el,{rowHeight:item=>item.height,threshold:10,overscan:2});
    variable.setItems(Array.from({length:1000},(_,id)=>({id,height:id%2?60:30})));
    assert.equal(variable.totalHeight,45000);
    el.scrollTop=22500;variable.sync();assert.ok(variable.mounted<15);
    variable.update(0,{height:50});assert.equal(variable.totalHeight,45020);assert.equal(el.scrollTop,22520);
    el.scrollTop=44900;variable.sync();assert.equal(el.children.at(-2).textContent,'999');
    variable.destroy();
  }finally{globalThis.document=oldDoc;globalThis.cancelAnimationFrame=oldCancel;globalThis.requestAnimationFrame=oldRAF;}
});

test('segmented control uses one thumb and retargets unequal widths', async () => {
  const {createSegmentedControl}=await import('../src/components/widgets.js');
  const old=globalThis.document;
  class SegmentNode{
    constructor(){this.children=[];this.style={};this.attrs={};const set=new Set();this.classList={add:(...x)=>x.forEach(v=>set.add(v)),remove:(...x)=>x.forEach(v=>set.delete(v)),toggle:(x,v)=>v?set.add(x):set.delete(x),contains:x=>set.has(x)};}
    setAttribute(k,v){this.attrs[k]=v;} replaceChildren(...nodes){this.children=nodes;}
    append(node){node.offsetLeft=this.children.length*50;node.offsetTop=3;node.offsetWidth=this.children.length*40;node.offsetHeight=30;this.children.push(node);}
    addEventListener(){} getBoundingClientRect(){return {};}
  }
  globalThis.document={createElement:()=>new SegmentNode()};
  try{
    const root=new SegmentNode();const control=createSegmentedControl(root,[{value:100,label:'100'},{value:10000,label:'10000'}]);
    const thumb=root.children[1];assert.equal(thumb.style.width,'80px');control.select(10000);
    assert.equal(root.children[1],thumb);assert.equal(thumb.style.width,'120px');
    assert.equal(thumb.style.transform,'translate3d(150px,3px,0)');
    assert.equal(root.children[3].attrs['aria-pressed'],'true');control.destroy();assert.equal(root.children.length,0);
  }finally{globalThis.document=old;}
});

test('1.5 geometry and primitive exports are consistent with the bundle', async () => {
  const source = await import('../src/index.js');
  const bundle = await import('../dist/iris/aether-ui.esm.js');
  assert.deepEqual(source.AETHER_GEOMETRY.widths,{large:1180,medium:780,small:460});
  assert.deepEqual(bundle.AETHER_GEOMETRY,source.AETHER_GEOMETRY);
  for(const name of ['createRadioCards','createStepper','createTagEditor','createSearchBox','createSortableList','createFloatingActions','createLogDock','createPageOverlays']){
    assert.equal(typeof source[name],'function');assert.equal(typeof bundle[name],'function');
  }
});
test('single-theme token artifacts exclude the other palette', async()=>{
  const {readFile}=await import('node:fs/promises');
  const iris=await readFile(new URL('../dist/iris/aether-tokens.css',import.meta.url),'utf8');
  const amber=await readFile(new URL('../dist/amber/aether-tokens.css',import.meta.url),'utf8');
  assert.doesNotMatch(iris,/data-aether-theme="amber"/);
  assert.doesNotMatch(amber,/data-aether-theme="iris"/);
  for(const css of [iris,amber]){assert.match(css,/--aether-window-shadow/);assert.match(css,/--aether-island-shadow/);}
});

test('aura presets are decoupled from themes and extensible via registerAura', async () => {
  const { BUILTIN_THEMES, BUILTIN_AURAS, registerAura, getAura, listAuras, renderAuraCSS } = await import('../src/index.js');
  assert.equal(BUILTIN_THEMES.amber.light['--aether-aura-spectrum'], undefined);
  assert.equal(BUILTIN_THEMES.amber.dark['--aether-aura-glow'], undefined);
  assert.equal(getAura().id, 'default');
  assert.equal(getAura('off').light['--aether-aura-spectrum'], 'none');
  const prism = registerAura('prism', {
    name: 'Prism Aura',
    light: { '--aether-aura-spectrum': 'conic-gradient(from 0deg, #0ea5e9, #a855f7, #0ea5e9)' },
    dark: { '--aether-aura-spectrum': 'conic-gradient(from 0deg, #38bdf8, #c084fc, #38bdf8)' }
  });
  assert.equal(getAura('prism').id, prism.id);
  assert.ok(listAuras().some((a) => a.id === 'prism'));
  assert.match(renderAuraCSS('prism'), /\[data-aura="prism"\]\[data-theme="dark"\]/);
});

test('shared reorder supports replaced cards and preserves index-based swap geometry', async () => {
  const { animateReorder } = await import('../src/motion/reorder.js');
  const frames = [];
  const card = left => ({getBoundingClientRect: () => ({left, top: 0}), animate: (keys, timing) => frames.push({keys,timing})});
  const list = {children:[card(0),card(100)]};
  let mutations = 0;
  animateReorder(list, () => { mutations++; list.children = [card(0),card(100)]; }, {swap:[0,1],duration:300});
  assert.equal(mutations,1);
  assert.equal(frames.length,2);
  assert.equal(frames[0].keys[0].transform,'translate3d(100px, 0px, 0)');
  assert.equal(frames[1].keys[0].transform,'translate3d(-100px, 0px, 0)');
});

test('conditional adapter initializes first render without layout or animation', async () => {
  const {setConditionalVisible,setConditionalGroup} = await import('../src/motion/conditional.js');
  const a={hidden:false},b={hidden:true};
  setConditionalVisible(a,false,{initialImmediate:true,compact:true});
  assert.equal(a.hidden,true);
  assert.equal(a.inert,true);
  setConditionalGroup([a,b],[false,true],{initialImmediate:true});
  assert.equal(b.hidden,false);
  assert.equal(b.inert,false);
});

test('popup geometry flips above the anchor and stays within narrow viewports',async()=>{
  const {computePopupPosition}=await import('../src/components/widgets.js');
  const p=computePopupPosition({top:660,bottom:700,left:290},{width:550,height:300,viewportWidth:320,viewportHeight:740});
  assert.deepEqual(p,{width:304,left:8,top:354});
  const q=computePopupPosition({top:20,bottom:50,left:20},{width:200,height:120,viewportWidth:320,viewportHeight:740});
  assert.deepEqual(q,{width:200,left:20,top:56});
});

test('relative log scroll works for different heights and clamps overscroll',async()=>{
  const {syncScrollRatio}=await import('../src/shell/scroll-ratio.js');
  const from={scrollHeight:1000,clientHeight:200,scrollTop:400},to={scrollHeight:1000,clientHeight:400,scrollTop:0};
  syncScrollRatio(from,to);assert.equal(to.scrollTop,300);
  from.scrollTop=900;syncScrollRatio(from,to);assert.equal(to.scrollTop,600);
  from.scrollHeight=100;syncScrollRatio(from,to);assert.equal(to.scrollTop,600);
});

test('rapid FLIP reorder cancels prior animations without stacking transforms',async()=>{
  const {animateReorder}=await import('../src/motion/reorder.js');
  const list={children:[]},animations=[];
  const card=()=>({getBoundingClientRect(){return {left:list.children.indexOf(this)*100,top:0};},animate(){const a={cancelled:false,cancel(){this.cancelled=true;this.oncancel?.();}};animations.push(a);return a;}});
  list.children=[card(),card()];
  animateReorder(list,()=>list.children.reverse());
  animateReorder(list,()=>list.children.reverse());
  assert.equal(animations.length,4);assert.ok(animations.slice(0,2).every(a=>a.cancelled));assert.ok(animations.slice(2).every(a=>!a.cancelled));
});

test('current release exports confirm dialog, tiered spring presets, dual-axis depth, responsive exit styles, and synced design tokens', async () => {
  const esm = await import('../dist/iris/aether-ui.esm.js');
  assert.equal(esm.AETHER_VERSION, pkgVersion);
  assert.equal(typeof esm.createConfirmDialog, 'function');
  assert.equal(typeof esm.triggerCheckboxUncheck, 'function');
  assert.equal(typeof esm.computeDepthTravelY, 'function');
  assert.equal(typeof esm.clearDepthHandoff, 'function');
  assert.equal(esm.DEPTH_TURN_SPEEDS.fast, 480);
  assert.equal(esm.DEPTH_TURN_SPEEDS.standard, 720);
  assert.equal(esm.AETHER_SPRING_PRESETS.button.from, 0.94);
  assert.equal(esm.AETHER_SPRING_PRESETS.soft.from, 0.975);
  assert.equal(esm.AETHER_SPRING_PRESETS.subtle.from, 0.985);
  assert.ok(esm.AETHER_ICONS.calendar);
  assert.ok(esm.AETHER_ICONS.calendarCheck);
  assert.equal(esm.AETHER_ICONS.room, undefined);
  assert.equal(esm.AETHER_ICONS.reservationRule, undefined);
  assert.equal(typeof esm.registerIcons, 'function');
  assert.equal(typeof esm.scopeSvgIds, 'function');
  assert.equal(typeof esm.installSlowTextSelection, 'function');
  assert.ok(esm.AETHER_CSS.includes('--aether-btn-disabled-bg'));
  assert.ok(esm.AETHER_CSS.includes('--aether-recessed-bg'));
  assert.ok(esm.AETHER_CSS.includes('.aether-confirm-backdrop'));
  assert.ok(esm.AETHER_CSS.includes('.aether-pill[hidden]'));
  assert.ok(esm.AETHER_CSS.includes('.aether-recessed-panel'));
  assert.ok(esm.AETHER_CSS.includes('.aether-responsive-exit-text'));
  assert.ok(esm.AETHER_CSS.includes('.aether-content.module-depth-motion'));
  assert.ok(esm.AETHER_CSS.includes('appearance: base-select'));
  assert.ok(esm.AETHER_CSS.includes('@keyframes aether-checkbox-unpop'));
  assert.ok(esm.AETHER_CSS.includes('@keyframes aether-check-erase'));
  assert.ok(esm.AETHER_CSS.includes('.aether-details > summary:focus-visible'));
});

test('Unicode limiter, registerIcons, scopeSvgIds, and Amber disabled tokens work as expected',async()=>{
 const source=await import('../src/index.js'),bundle=await import('../dist/iris/aether-ui.esm.js');
 const {readFile}=await import('node:fs/promises');
 assert.equal(source.limitText('甲😀乙',2),'甲😀');
 assert.equal(source.limitText('',12),'');
 assert.equal(typeof bundle.limitText,'function');
 source.registerIcons({customTest:'<circle cx="12" cy="12" r="5"/>'});
 assert.match(source.icon('customTest'),/<circle cx="12" cy="12" r="5"\/>/);
 const scoped=source.scopeSvgIds('<svg><defs><linearGradient id="g1"></linearGradient></defs><rect fill="url(#g1)"/></svg>','demo');
 assert.match(scoped,/id="demo-\d+-g1"/);
 assert.match(scoped,/url\(#demo-\d+-g1\)/);
 const amberTokens=await readFile(new URL('../dist/amber/aether-tokens.css',import.meta.url),'utf8');
 assert.match(amberTokens,/--aether-btn-disabled-bg/);
 assert.match(amberTokens,/--aether-primary-disabled-bg/);
});

test('native picker uses beta60 vertical reveal and no popup scaling or fade',async()=>{
 const {AETHER_CSS}=await import('../dist/iris/aether-ui.esm.js');
 assert.match(AETHER_CSS,/clip-path 360ms cubic-bezier/);
 assert.ok(AETHER_CSS.includes('.aether-select:open::picker(select) { clip-path: inset(-24px round 14px); }'));
 assert.ok(!AETHER_CSS.includes('aether-picker-in'));
});
test('AutoSave is available in both distribution formats',async()=>{
 const esm=await import('../dist/iris/aether-ui.esm.js');
 assert.equal(typeof esm.createAutoSaveManager,'function');
 const {readFileSync}=await import('node:fs');
 const {runInNewContext}=await import('node:vm');
 const context={};
 runInNewContext(readFileSync(new URL('../dist/iris/aether-ui.iife.js',import.meta.url),'utf8'),context);
 assert.equal(typeof context.AetherUI.createAutoSaveManager,'function');
});

test('titlebar status dots stay non-shrinking, halo-safe, and overview eyebrow exposes accent dot', async()=>{
  const {AETHER_CSS}=await import('../dist/iris/aether-ui.esm.js');
  assert.match(AETHER_CSS,/\.aether-pill-dot\s*\{[^}]*min-width:\s*7px;[^}]*min-height:\s*7px;[^}]*flex:\s*0 0 7px;[^}]*aspect-ratio:\s*1 \/ 1;[^}]*overflow:\s*visible;/);
  assert.match(AETHER_CSS,/\.aether-pill-dot\s*\{[^}]*background:\s*var\(--aether-success\);[^}]*box-shadow:\s*0 0 0 3px var\(--aether-success-soft\);/);
  assert.match(AETHER_CSS,/\.aether-page-state\s*\{[^}]*padding-left:\s*3px;[^}]*margin-left:\s*-3px;/);
  assert.match(AETHER_CSS,/\.aether-page-state::before\s*\{[^}]*min-width:\s*6px;[^}]*min-height:\s*6px;[^}]*flex:\s*0 0 6px;[^}]*aspect-ratio:\s*1 \/ 1;/);
  assert.match(AETHER_CSS,/\.aether-eyebrow-dot\s*\{[^}]*flex:\s*0 0 5px;[^}]*box-shadow:\s*0 0 0 4px var\(--aether-accent-soft\);/);
  assert.match(AETHER_CSS,/\.aether-console\[data-task-state="running"\] \.aether-island-fill\s*\{[^}]*animation:\s*aether-ring-hue/);
  assert.match(AETHER_CSS,/\.console dialog\.aether-aura-dialog\[open\]\s*\{[^}]*pointer-events:\s*auto;/);
});

test('default widths and rail menu typography/path restore align with Laike Console', async () => {
  const source = await import('../src/index.js');
  const consoleSource = fs.readFileSync(new URL('../src/shell/console.js', import.meta.url), 'utf8');
  const core = fs.readFileSync(new URL('../src/styles/core.css', import.meta.url), 'utf8');
  assert.deepEqual(source.AETHER_GEOMETRY.widths, {
    large: source.AETHER_WINDOW_SIZES.large[0],
    medium: source.AETHER_WINDOW_SIZES.medium[0],
    small: source.AETHER_WINDOW_SIZES.small[0]
  });
  assert.deepEqual(source.AETHER_WINDOW_SIZES.small, [460, 760]);
  assert.match(core, /\.aether-brand-eyebrow\s*\{[^}]*font-size:\s*11px;[^}]*font-weight:\s*600;[^}]*letter-spacing:\s*\.035em;/);
  assert.match(core, /\.aether-brand-name\s*\{[^}]*font-size:\s*18px;[^}]*font-weight:\s*650;[^}]*letter-spacing:\s*-\.02em;/);
  assert.match(core, /\.aether-nav-item\s*\{[^}]*font-size:\s*13px;[^}]*font-weight:\s*500;/);
  assert.match(core, /\.aether-rail-status\s*\{[^}]*font-size:\s*11px;[^}]*font-weight:\s*400;[^}]*line-height:\s*1\.6;/);
  assert.match(core, /\.aether-rail-foot\s*\{[^}]*font-size:\s*10\.5px;[^}]*line-height:\s*1\.8;/);
  assert.match(consoleSource, /const openActivePath = \(animate = false\) => \{[\s\S]*?navEl\.querySelector\('\.aether-nav-item\.active'\)[\s\S]*?setBranch\(branch, true, animate\);[\s\S]*?syncNavSlider\(\);/);
  assert.match(consoleSource, /if \(expanded\) openActivePath\(false\);/);
  assert.match(consoleSource, /railEl\.addEventListener\('mouseenter', \(\) => \{ openActivePath\(false\); syncNavSlider\(\); \}\);/);
});


test('rail dot ring, uniform collapse timing, submenu shadow visibility and layout-transition rail hide', async () => {
  const { AETHER_CSS } = await import('../dist/iris/aether-ui.esm.js');
  assert.match(AETHER_CSS, /\.aether-dot-live\s*\{[^}]*min-width:\s*7px;[^}]*min-height:\s*7px;[^}]*flex:\s*0 0 7px;[^}]*aspect-ratio:\s*1 \/ 1;[^}]*overflow:\s*visible;[^}]*box-shadow:\s*0 0 0 3px var\(--aether-success-soft\);/);
  assert.match(AETHER_CSS, /\.aether-brand-text\s*\{[^}]*transition:\s*opacity 240ms[^}]*transform 280ms/);
  assert.match(AETHER_CSS, /\.aether-nav-label\s*\{[^}]*transition:\s*opacity 240ms[^}]*transform 280ms/);
  assert.match(AETHER_CSS, /\.aether-rail-foot\s*\{[^}]*transform:\s*translateX\(-4px\);[^}]*transition:\s*opacity 240ms[^}]*transform 280ms/);
  assert.match(AETHER_CSS, /\.aether-nav-branch\[open\]::details-content\s*\{[^}]*overflow:\s*visible;/);
  assert.match(AETHER_CSS, /\.aether-nav-branch\[open\] > \.aether-nav-branch-body\s*\{[^}]*overflow:\s*visible;/);
  assert.match(AETHER_CSS, /\.aether-console:is\(\.is-resizing, \.layout-transition\)\.portrait \.aether-rail\s*\{[^}]*display:\s*none !important;/);
});
