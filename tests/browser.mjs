import {pathToFileURL} from 'node:url';
const {chromium}=await import(process.env.AETHER_PLAYWRIGHT || 'playwright-core');
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.AETHER_CHROME || undefined,headless:true,args:['--allow-file-access-from-files']});
try{
const page=await browser.newPage({viewport:{width:1440,height:900}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(new URL('../examples/playground.html',import.meta.url).href);
await page.waitForFunction(()=>window.__aetherPlayground);
const run=fn=>page.evaluate(fn);
// Headless Chrome can defer the start of a CSS transition by several frames; wait for the
// console window-shadow transition to finish instead of assuming a fixed delay.
await page.evaluate(()=>{
  window.__settleWindowShadow = async (el = window.__aetherPlayground.consoleEl) => {
    await new Promise(resolve => setTimeout(resolve, 100));
    for (let i = 0; i < 100; i++) {
      const running = el.getAnimations().filter(a => a.transitionProperty === 'box-shadow' && a.playState === 'running');
      if (!running.length) return;
      await new Promise(resolve => setTimeout(resolve, 50));
    }
  };
});
// Public inputs: IME commit and invariant of one remaining keyword.
await run(async ()=>{
  const {createCountedInput,createKeywordFields}=await import('../dist/iris/aether-ui.esm.js');
  const a=window.__aetherPlayground,box=document.createElement('div');a.shadow.append(box);
  const c=document.createElement('div'),k=document.createElement('div');box.append(c,k);
  const changes=[],counted=createCountedInput(c,{maxLength:2,onChange:v=>changes.push(v)});
  const input=counted.input;input.dispatchEvent(new CompositionEvent('compositionstart'));input.value='甲😀乙';input.dispatchEvent(new InputEvent('input',{isComposing:true}));
  if(changes.length||input.value!=='甲😀乙')throw Error('IME prematurely committed');
  input.dispatchEvent(new CompositionEvent('compositionend'));input.dispatchEvent(new InputEvent('input'));
  if(changes.length!==1||counted.value!=='甲😀'||c.querySelector('.aether-input-count').textContent!=='2/2')throw Error('Unicode commit');
  const keywords=createKeywordFields(k,{values:['A','B']});
  k.querySelector('.aether-keyword-row button').click();
  if(keywords.value.join()!=='B')throw Error('first keyword not removed');
  // Row removal is animated (fold), so target the surviving row by value instead of DOM order.
  const remaining=[...k.querySelectorAll('.aether-keyword-row')].find(row=>row.querySelector('input').value==='B');
  if(!remaining)throw Error('surviving keyword row missing');
  remaining.querySelector('button').click();
  if(keywords.value.length!==1||keywords.value[0]!=='')throw Error('last keyword invariant');
  counted.destroy();keywords.destroy();box.remove();
});
// Theme branding and raised menu press material follow the palette.
for (const theme of ['iris']) {
  for (const mode of ['light','dark']) {
    const result = await page.evaluate(async ([theme,mode])=>{
      const a=window.__aetherPlayground;
      a.setTheme(theme);a.setMode(mode);
      const root=a.shadow;
      const btn=root.querySelector('.aether-nav-item:not(.active)');
      btn.setAttribute('data-aether-pressed','');
      await new Promise(resolve=>setTimeout(resolve,350));
      await window.__settleWindowShadow();
      const style=getComputedStyle(btn);
      const probe=document.createElement('span');probe.style.cssText='position:absolute;pointer-events:none;box-shadow:var(--aether-window-shadow)';a.consoleEl.append(probe);
      const result={name:root.querySelector('.aether-brand-name').textContent, background:style.backgroundImage,shadow:style.boxShadow,windowShadow:getComputedStyle(a.consoleEl).boxShadow,tokenShadow:getComputedStyle(probe).boxShadow};probe.remove();
      btn.removeAttribute('data-aether-pressed');
      return result;
    },[theme,mode]);
    assert.equal(result.name,'Aether Iris');
    assert.match(result.background,/linear-gradient/);
    assert.notEqual(result.shadow,'none');
    assert.equal(result.windowShadow,result.tokenShadow);
  }
}
// The Amber product is a separate bundle; verify it is self-contained and clamps the other palette.
{
  const amberPage=await browser.newPage({viewport:{width:1280,height:900}});
  const amberErrors=[];amberPage.on('pageerror',e=>amberErrors.push(e.message));
  await amberPage.setContent('<div id="amber-host"></div>');
  await amberPage.addScriptTag({path:new URL('../dist/amber/aether-ui.iife.js',import.meta.url).pathname});
  const amberResult=await amberPage.evaluate(()=>{
    const ui=AetherUI.createAetherConsole({id:'amber-probe',container:document.getElementById('amber-host'),pages:[{id:'home',label:'Home',html:'Home'}]});
    const cs=getComputedStyle(ui.consoleEl);
    return {built:AetherUI.AETHER_BUILT_THEMES,defaultTheme:AetherUI.DEFAULT_THEME,themes:AetherUI.listThemes().map(t=>t.id),
      clamped:ui.setTheme('iris').id,accent:cs.getPropertyValue('--aether-accent').trim(),text:cs.getPropertyValue('--aether-text').trim(),stage:cs.getPropertyValue('--aether-stage-bg').trim(),card:cs.getPropertyValue('--aether-card-bg').trim(),elevated:cs.getPropertyValue('--aether-card-elevated').trim(),hairline:cs.getPropertyValue('--aether-hairline').trim(),
      cssHasIris:AetherUI.AETHER_CSS.includes('Aether Iris')};
  });
  assert.deepEqual(amberResult.built,['amber']);
  assert.equal(amberResult.defaultTheme,'amber');
  assert.deepEqual(amberResult.themes,['amber']);
  assert.equal(amberResult.clamped,'amber');
  assert.equal(amberResult.accent,'#9a6029');
  assert.equal(amberResult.text,'#594332');
  assert.equal(amberResult.cssHasIris,false);
  assert.notEqual(amberResult.stage,amberResult.card,'amber stage and card must differ');
  assert.notEqual(amberResult.card,amberResult.elevated,'amber card and elevated must differ');
  assert.match(amberResult.hairline,/rgba\(/,'amber hairline should be translucent');
  assert.deepEqual(amberErrors,[]);
  await amberPage.close();
}

await run(()=>{const a=window.__aetherPlayground;a.navigate('studio');a.setMode('light');a.setMinimized(true);});
await page.waitForTimeout(1200);
await run(()=>window.__aetherPlayground.shadow.querySelector('#modeBtn svg').dispatchEvent(new MouseEvent('click',{bubbles:true,composed:true})));
assert.equal(await run(()=>window.__aetherPlayground.getDiagnostics().minimized),true);
assert.equal(await run(()=>window.__aetherPlayground.getMode()),'dark');
await page.waitForTimeout(350);
await run(()=>window.__settleWindowShadow());
const islandShadow=await run(()=>{const a=window.__aetherPlayground,p=document.createElement('span');p.style.cssText='position:absolute;box-shadow:var(--aether-island-shadow)';a.consoleEl.append(p);const result=[getComputedStyle(a.consoleEl).boxShadow,getComputedStyle(p).boxShadow];p.remove();return result;});
assert.equal(islandShadow[0],islandShadow[1]);

assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelector('#modeSeg .active').textContent),'Dark');
await run(()=>window.__aetherPlayground.setMinimized(false));
await page.waitForTimeout(1200);

// Accordion reveal is independent of tactile button scale.
await run(()=>window.__aetherPlayground.navigate('spring'));
await page.waitForTimeout(600);
const accordion=page.locator('.aether-details').filter({hasText:'瀑布式展开'});
const heading=accordion.locator('summary');
const body=accordion.locator('.aether-details-body');
await heading.hover();
await page.mouse.down();
// 1.5.5 moved the accordion summary to the soft press tier; the reveal itself must stay unscaled.
assert.equal(await heading.getAttribute('data-aether-pressed'),'soft');
await page.mouse.up();
const heights=[];
for(let i=0;i<8;i++){
  heights.push(await accordion.evaluate(el=>el.getBoundingClientRect().height));
  // The pressed summary may carry its soft-tier scale; the expanding body never scales.
  const headingScale = await heading.evaluate(el=>getComputedStyle(el).scale);
  // Soft-tier press may overshoot slightly while its spring settles; the reveal must not scale.
  assert.ok(headingScale === 'none' || (Number(headingScale) >= 0.9 && Number(headingScale) <= 1.05), `unexpected summary scale ${headingScale}`);
  assert.equal(await body.evaluate(el=>getComputedStyle(el).scale),'none');
  await page.waitForTimeout(50);
}
assert.ok(heights.at(-1)>heights[0]);
assert.ok(heights.every((h,i)=>i===0||h>=heights[i-1]-1));
await heading.click();
await page.waitForTimeout(450);
assert.equal(await accordion.getAttribute('open'),null);
const tactile=page.getByRole('button',{name:'按压回弹 260/12'});
await tactile.hover();
await page.mouse.down();
assert.notEqual(await tactile.getAttribute('data-aether-pressed'),null);
await page.mouse.up();

await run(()=>window.__aetherPlayground.navigate('studio'));
await page.waitForTimeout(600);

// Nested navigation retains the current page, not the expanded branch state.
await run(async ()=>{
  const {createAetherConsole}=await import('../dist/iris/aether-ui.esm.js');
  window.__navFixture=createAetherConsole({id:'nav-fixture',pages:[
    {id:'home',label:'Home',html:'Home'},
    {id:'root',label:'Root',children:[{id:'nested',label:'Nested',children:[{id:'leaf',label:'Leaf',html:'Leaf'}]}]},
    {id:'other',label:'Other',html:'Other'}]});
});
const fixture=page.locator('#nav-fixture');
await fixture.locator('#rail').hover();
await fixture.locator('summary').first().click();
await fixture.locator('summary').nth(1).click();
await fixture.locator('[data-page=leaf]').click();
await page.mouse.move(1400,850);
await page.waitForTimeout(500);
assert.equal(await fixture.locator('details[open]').count(),0);
await fixture.locator('#rail').hover();
await fixture.locator('summary').first().click();
await page.waitForTimeout(500);
assert.equal(await fixture.locator('details[open]').count(),2);
assert.equal(await fixture.locator('[data-page=leaf]').getAttribute('aria-current'),'page');
await run(()=>window.__navFixture.destroy());

// Consumer-owned logo and rail footer slots.
await run(async ()=>{
  const {createAetherConsole}=await import('../dist/iris/aether-ui.esm.js');
  const ui=createAetherConsole({id:'slot-fixture',pages:[{id:'home',label:'Home',html:'Home'}],
    brand:{name:'Slot',mark:'<svg data-slot="logo" width="16" height="16"></svg>'},railFooter:'<span id="slot-footer">footer</span>'});
  if(!ui.shadow.querySelector('.aether-brand-mark [data-slot="logo"]'))throw Error('brand.mark missing');
  if(ui.shadow.querySelector('#slot-footer')?.textContent!=='footer')throw Error('railFooter missing');
  ui.destroy();
});

// Layout selector follows external changes and live edge dragging.
await run(()=>window.__aetherPlayground.setLayout('large'));
await page.waitForTimeout(500);
const resizeRect = await run(()=>{const r=window.__aetherPlayground.shadow.querySelector('#resizeRight').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};});
await page.mouse.move(resizeRect.x,resizeRect.y);
await page.mouse.down();
await page.mouse.move(resizeRect.x-220,resizeRect.y,{steps:12});
assert.equal(await run(()=>window.__aetherPlayground.getLayout()),'medium');
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelector('#layoutSeg .active').textContent),'中');
await page.mouse.up();
// Each corner updates both axes, including when a drag crosses a layout threshold.
for (const [id,dx,dy] of [['resizeNw',100,45],['resizeNe',-100,45],['resizeSw',100,-45],['resizeSe',-100,-45]]) {
  await run(()=>window.__aetherPlayground.setLayout('large'));
  await page.waitForTimeout(500);
  const before=await run(()=>{const r=window.__aetherPlayground.consoleEl.getBoundingClientRect();return {w:r.width,h:r.height};});
  const handle=await page.locator('#resize'+id.slice(6)).boundingBox();
  await page.mouse.move(handle.x+handle.width/2,handle.y+handle.height/2);
  await page.mouse.down();
  await page.mouse.move(handle.x+handle.width/2+dx,handle.y+handle.height/2+dy,{steps:8});
  const after=await run(()=>{const r=window.__aetherPlayground.consoleEl.getBoundingClientRect();return {w:r.width,h:r.height};});
  assert.ok(after.w<before.w && after.h<before.h,id);
  await page.mouse.up();
  await page.waitForTimeout(450);
}
await run(()=>{const a=window.__aetherPlayground;a.navigate('adaptive');a.setLayout('small');});
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelector('#tiers .active').textContent),'小');
await page.waitForTimeout(500);

await run(()=>{const a=window.__aetherPlayground;a.navigate('aura');a.setThinking(true,{progress:15});});
await page.waitForTimeout(500);
await run(()=>{const a=window.__aetherPlayground;a.setOpen(false);a.setThinking(true,{progress:20});});
await page.waitForFunction(()=>{const a=window.__aetherPlayground;return !a.getDiagnostics().open&&!a.consoleEl.inert&&a.shadow.querySelector('#islandAura').hidden;},undefined,{timeout:1800});
await run(()=>window.__aetherPlayground.setOpen(true));
await page.waitForFunction(()=>{const a=window.__aetherPlayground;return a.getDiagnostics().open&&!a.consoleEl.inert&&!a.shadow.querySelector('#islandAura').hidden;},undefined,{timeout:1800});
await run(()=>window.__aetherPlayground.setMinimized(true));
await page.waitForTimeout(100);
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelector('#islandAura').hidden),true);
await page.waitForTimeout(1100);
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelector('#islandAura').hidden),false);
await run(()=>window.__aetherPlayground.setMinimized(false));
await page.waitForTimeout(1100);
await run(()=>{let a=window.__aetherPlayground;for(const id of ['glass','components','spring','depth','adaptive','engine'])a.navigate(id);});
await page.waitForTimeout(900);
const stats=await run(()=>window.__aetherPlayground.shadow.querySelector('#stats').textContent);
console.log(stats);assert.match(stats,/数据 1000/);
assert.ok(await run(()=>window.__aetherPlayground.shadow.querySelectorAll('.aether-queue-row').length)<30);
for(const mode of ['light','dark','system'])for(const layout of ['small','medium','large'])await page.evaluate(([mode,layout])=>{const a=window.__aetherPlayground;a.setMode(mode);a.setLayout(layout);},[mode,layout]);
await page.waitForTimeout(500);
assert.deepEqual(errors,[]);
await run(()=>window.__aetherPlayground.navigate('adaptive'));
await page.waitForTimeout(1400);
await run(()=>window.__aetherPlayground.shadow.querySelector('#dates .aether-calendar-trigger').click());
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelectorAll('#dates .aether-calendar-grid').length),2);
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelectorAll('#dates button[data-day]').length),84);
await run(()=>{const root=window.__aetherPlayground.shadow;const days=root.querySelectorAll('#dates button[data-day]:not(:disabled)');days[0].click();days[3].click();});
assert.match(await run(()=>window.__aetherPlayground.shadow.querySelector('#dates .aether-calendar-trigger').textContent),/\d{4}-\d{2}-\d{2} ～ \d{4}-\d{2}-\d{2}/);
await run(()=>window.__aetherPlayground.shadow.querySelector('#datetime-range .aether-calendar-trigger').click());
for(const i of [0,1]){
  await page.evaluate(i=>{const root=window.__aetherPlayground.shadow;root.querySelectorAll('#datetime-range .aether-fused-side')[i].querySelectorAll('button')[1].click();},i);
  assert.deepEqual(await run(()=>Array.from(window.__aetherPlayground.shadow.querySelectorAll('#datetime-range .aether-calendar-grid')).map(n=>n.hidden)),i===0?[true,false]:[false,true]);
  assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelector('#datetime-range .aether-calendar-body .aether-fused-clock-side')!==null),true);
}
await run(()=>{const root=window.__aetherPlayground.shadow;root.querySelectorAll('#datetime-range .aether-fused-side')[1].querySelector('button').click();});
assert.deepEqual(await run(()=>Array.from(window.__aetherPlayground.shadow.querySelectorAll('#datetime-range .aether-calendar-grid')).map(n=>n.hidden)),[false,false]);
await run(()=>window.__aetherPlayground.shadow.querySelector('#datetime-range .aether-calendar-trigger').click());
await run(()=>window.__aetherPlayground.shadow.querySelector('#time .aether-clock-trigger').click());
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelectorAll('#time .aether-clock-list').length),3);
await run(()=>{const root=window.__aetherPlayground.shadow;root.querySelectorAll('#time .aether-clock-list')[0].children[13].click();root.querySelectorAll('#time .aether-clock-list')[1].children[42].click();root.querySelectorAll('#time .aether-clock-list')[2].children[9].click();});
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelector('#time .aether-clock-trigger').textContent),'13:42:09');
await run(()=>window.__aetherPlayground.shadow.querySelector('#time .aether-clock-panel > button').click());
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelector('#time .aether-clock-panel').hidden),true);
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelectorAll('#datetime .aether-calendar-trigger,#datetime .aether-clock-trigger').length),2);
await run(()=>{const root=window.__aetherPlayground.shadow;root.querySelector('#content').scrollTop=150;});
await page.waitForTimeout(50);
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelector('#console').classList.contains('content-scrolling')),true);
await run(()=>window.__aetherPlayground.navigate('engine'));
await page.waitForTimeout(1400);
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelectorAll('#counts .aether-segment-slider').length),1);
await run(()=>window.__aetherPlayground.shadow.querySelector('#counts button:last-child').click());
await page.waitForTimeout(450);
assert.match(await run(()=>window.__aetherPlayground.shadow.querySelector('#stats').textContent),/数据 10000/);
const primitiveResult=await run(async()=>{
  const {createSortableList,createLogDock}=await import('../dist/iris/aether-ui.esm.js');
  const host=document.createElement('div');document.body.append(host);
  const rows=document.createElement('div');host.append(rows);
  const sortable=createSortableList(rows,{items:['A','B','C']});
  const first=rows.firstElementChild;
  sortable.move(0,2);
  const result={order:sortable.value,identity:rows.lastElementChild===first};
  const source=document.createElement('div');source.style.cssText='height:50px;overflow:auto';source.textContent=Array.from({length:40},(_,i)=>'line '+i).join('\n');source.style.whiteSpace='pre';host.append(source);
  const dock=createLogDock(host,source);const log=dock.element.querySelector('pre');log.style.cssText='height:100px;overflow:auto';
  source.scrollTop=(source.scrollHeight-source.clientHeight)/2;source.dispatchEvent(new Event('scroll'));
  result.ratio=log.scrollTop/Math.max(1,log.scrollHeight-log.clientHeight);
  dock.destroy();sortable.destroy();host.remove();return result;
});
assert.deepEqual(primitiveResult.order,['B','C','A']);
assert.equal(primitiveResult.identity,true);
assert.ok(Math.abs(primitiveResult.ratio-.5)<.04);
// Real pointer drag, keyboard alternative, image selection and measured queue sizing.
await run(async()=>{
  const {createSortableList,createImageGrid,createVirtualQueue}=await import('../dist/iris/aether-ui.esm.js');
  const host=document.createElement('section');host.id='reorder-fixture';host.style.cssText='position:fixed;left:12px;top:12px;width:300px;background:white;z-index:2147483647;padding:8px';document.body.append(host);
  const list=document.createElement('div'),grid=document.createElement('div'),queueNode=document.createElement('div');
  list.id='drag-list';grid.id='drag-images';queueNode.id='auto-queue';grid.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:6px';queueNode.style.cssText='height:160px;overflow:auto;overflow-anchor:none';
  host.append(list,grid,queueNode);
  const sortable=createSortableList(list,{items:['A','B','C']});[...list.children].forEach(row=>row.style.cssText='display:flex;align-items:center;height:38px');
  const svg='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="#a5b4fc"/></svg>');
  let selected=null;const images=createImageGrid(grid,{draggable:true,items:[1,2,3].map(id=>({id,src:svg,alt:String(id)})),onSelect:item=>selected=item.id});
  [...grid.children].forEach(tile=>{tile.style.cssText='position:relative;height:86px;min-width:0';tile.querySelector('img').style.width='70px';const h=tile.querySelector('[data-aether-drag-handle]');h.style.cssText='position:absolute;top:0;right:0';});
  const queue=createVirtualQueue(queueNode,{rowHeight:'auto',estimatedRowHeight:40,threshold:10,overscan:3,render(row,item){row.textContent=item.label;row.style.minHeight=item.height+'px';}});
  queue.setItems(Array.from({length:1000},(_,id)=>({id,label:String(id),height:id%2?64:32})));
  window.__reorderFixture={host,sortable,images,queue,queueNode,get selected(){return selected;}};
});
const firstDrag=await page.locator('#drag-list > div:first-child [data-aether-drag-handle]').boundingBox();
const lastRow=await page.locator('#drag-list > div:last-child').boundingBox();
await page.mouse.move(firstDrag.x+firstDrag.width/2,firstDrag.y+firstDrag.height/2);
await page.mouse.down();await page.mouse.move(lastRow.x+lastRow.width/2,lastRow.y+lastRow.height/2,{steps:8});await page.mouse.up();
assert.deepEqual(await run(()=>window.__reorderFixture.sortable.value),['B','C','A']);
await page.waitForTimeout(350);
const imageHandle=page.locator('#drag-images > div:first-child [data-aether-drag-handle]');
await imageHandle.focus();await imageHandle.press('ArrowRight');
assert.deepEqual(await run(()=>window.__reorderFixture.images.value.map(x=>x.id)),[2,1,3]);
await page.waitForTimeout(350);
const imageFirst=await page.locator('#drag-images > div:first-child [data-aether-drag-handle]').boundingBox();
const imageLast=await page.locator('#drag-images > div:last-child').boundingBox();
await page.mouse.move(imageFirst.x+imageFirst.width/2,imageFirst.y+imageFirst.height/2);await page.mouse.down();await page.mouse.move(imageLast.x+imageLast.width/2,imageLast.y+imageLast.height/2,{steps:8});await page.mouse.up();
assert.deepEqual(await run(()=>window.__reorderFixture.images.value.map(x=>x.id)),[1,3,2]);
await page.waitForTimeout(350);
await page.locator('#drag-images > div:first-child button:not([data-aether-drag-handle])').click();
assert.equal(await run(()=>window.__reorderFixture.selected),1);
await page.waitForFunction(()=>window.__reorderFixture.queue.totalHeight>40000);
assert.ok(await run(()=>window.__reorderFixture.queue.mounted)<20);
await run(()=>{const f=window.__reorderFixture;f.queueNode.scrollTop=f.queue.totalHeight;f.queue.sync();});
await page.waitForFunction(()=>[...window.__reorderFixture.queueNode.children].some(n=>n.textContent==='999'));
await run(()=>{const f=window.__reorderFixture;f.sortable.destroy();f.images.destroy();f.queue.destroy();f.host.remove();delete window.__reorderFixture;});
// Page-scoped overlays: active out-of-view log, pause/resume actions and cleanup.
await run(async()=>{
  const {createAetherConsole,createDateRangePicker}=await import('../dist/iris/aether-ui.esm.js');
  window.__overlayFixture=createAetherConsole({id:'overlay-fixture',mode:'light',pages:[
    {id:'task',label:'Task',html:'<div style="height:1200px"></div><pre id="taskLog" style="height:100px;overflow:auto">test log</pre>',logDock:{selector:'#taskLog'},floatingActions:[{id:'top',label:'Top'},{id:'pause',label:'Pause',when:'running'},{id:'resume',label:'Resume',when:'paused'}],onFloatingAction(id,api){api.setTaskState({status:id==='pause'?'paused':'running',moduleId:'task'});}},
    {id:'other',label:'Other',render(stage){stage.innerHTML='<div id="scrollDate"></div><div style="height:1800px"></div>';const date=createDateRangePicker(stage.querySelector('#scrollDate'),{popup:true});return ()=>date.destroy();}}
  ]});
  window.__overlayFixture.setTaskState({status:'running',moduleId:'task'});
});
await page.waitForFunction(()=>!window.__overlayFixture.shadow.querySelector('.aether-auto-dock').hidden);
await run(()=>window.__overlayFixture.shadow.querySelector('.aether-floating-actions button:nth-child(3)').click());
await page.waitForFunction(()=>window.__overlayFixture.shadow.querySelector('.aether-auto-dock').hidden&&!window.__overlayFixture.shadow.querySelector('.aether-floating-actions button:nth-child(4)').hidden);
await run(()=>window.__overlayFixture.shadow.querySelector('.aether-floating-actions button:nth-child(4)').click());
await page.waitForFunction(()=>!window.__overlayFixture.shadow.querySelector('.aether-auto-dock').hidden);
await run(()=>{const a=window.__overlayFixture;a.contentEl.scrollTop=a.contentEl.scrollHeight;});
await page.waitForFunction(()=>window.__overlayFixture.shadow.querySelector('.aether-auto-dock').hidden);
await run(()=>{const a=window.__overlayFixture;a.navigate('other');});
assert.equal(await run(()=>window.__overlayFixture.shadow.querySelector('.aether-auto-dock')),null);
await page.waitForTimeout(600);
await run(()=>window.__overlayFixture.shadow.querySelector('#scrollDate .aether-calendar-trigger').click());
assert.equal(await run(()=>window.__overlayFixture.shadow.querySelector('#scrollDate .aether-calendar-panel').hidden),false);
await run(()=>{const a=window.__overlayFixture;a.contentEl.scrollTop=1000;});
await page.waitForFunction(()=>window.__overlayFixture.shadow.querySelector('#scrollDate .aether-calendar-panel').hidden);
await run(()=>window.__overlayFixture.destroy());
await run(()=>window.__aetherPlayground.destroy());
assert.equal(await run(()=>!!document.getElementById('aether-ui-host')),false);
console.log('browser scenarios passed');
}finally{await browser.close();}
