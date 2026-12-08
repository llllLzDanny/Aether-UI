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
// Theme branding and raised menu press material follow the palette.
for (const theme of ['iris','amber','iris']) {
  for (const mode of ['light','dark']) {
    const result = await page.evaluate(async ([theme,mode])=>{
      const a=window.__aetherPlayground;
      a.setTheme(theme);a.setMode(mode);
      const root=a.shadow;
      const btn=root.querySelector('.aether-nav-item:not(.active)');
      btn.setAttribute('data-aether-pressed','');
      await new Promise(resolve=>setTimeout(resolve,180));
      const style=getComputedStyle(btn);
      const result={name:root.querySelector('.aether-brand-name').textContent, background:style.backgroundImage,shadow:style.boxShadow};
      btn.removeAttribute('data-aether-pressed');
      return result;
    },[theme,mode]);
    assert.equal(result.name,theme==='amber'?'Aether Amber':'Aether Iris');
    assert.match(result.background,/linear-gradient/);
    assert.notEqual(result.shadow,'none');
  }
}
await run(()=>{const a=window.__aetherPlayground;a.navigate('studio');a.setMode('light');a.setMinimized(true);});
await page.waitForTimeout(1200);
await run(()=>window.__aetherPlayground.shadow.querySelector('#modeBtn svg').dispatchEvent(new MouseEvent('click',{bubbles:true,composed:true})));
assert.equal(await run(()=>window.__aetherPlayground.getDiagnostics().minimized),true);
assert.equal(await run(()=>window.__aetherPlayground.getMode()),'dark');
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelector('#modeSeg .active').textContent),'Dark');
await run(()=>window.__aetherPlayground.setMinimized(false));
await page.waitForTimeout(1200);

// Nested navigation retains the current page, not the expanded branch state.
await run(async ()=>{
  const {createAetherConsole}=await import('../dist/aether-ui.esm.js');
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
await page.waitForTimeout(500);
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelector('#islandAura').hidden),true);
await run(()=>window.__aetherPlayground.setOpen(true));
await page.waitForTimeout(500);
assert.equal(await run(()=>window.__aetherPlayground.shadow.querySelector('#islandAura').hidden),false);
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
for(const theme of ['iris','amber'])for(const mode of ['light','dark','system'])for(const layout of ['small','medium','large'])await run(()=>{}).then(()=>page.evaluate(([theme,mode,layout])=>{const a=window.__aetherPlayground;a.setTheme(theme);a.setMode(mode);a.setLayout(layout);},[theme,mode,layout]));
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
await run(()=>window.__aetherPlayground.destroy());
assert.equal(await run(()=>!!document.getElementById('aether-ui-host')),false);
console.log('browser scenarios passed');
}finally{await browser.close();}
