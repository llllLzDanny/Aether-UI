// Reproducible local Chrome renderer sampling (not OS CPU/GPU utilization).
const {chromium}=await import(process.env.AETHER_PLAYWRIGHT||'playwright-core');
const browser=await chromium.launch({executablePath:process.env.AETHER_CHROME||undefined,headless:true,args:['--allow-file-access-from-files']});
try{
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  await page.goto(new URL('../examples/playground.html',import.meta.url).href);
  await page.waitForFunction(()=>window.__aetherPlayground);
  const cdp=await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  const snapshot=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
  async function sample(name,work){
    await page.waitForTimeout(1100);
    const before=await snapshot(),start=performance.now();
    await work();const wall=performance.now()-start,after=await snapshot();
    return {name,wallMs:Math.round(wall),rendererTaskMs:+((after.TaskDuration-before.TaskDuration)*1000).toFixed(2),scriptMs:+((after.ScriptDuration-before.ScriptDuration)*1000).toFixed(2),layouts:after.LayoutCount-before.LayoutCount,styleRecalcs:after.RecalcStyleCount-before.RecalcStyleCount,heapMiB:+(after.JSHeapUsedSize/1048576).toFixed(2),nodes:after.Nodes};
  }
  const results=[];
  results.push(await sample('open idle (2s)',()=>page.waitForTimeout(2000)));
  await page.evaluate(()=>window.__aetherPlayground.setOpen(false));
  results.push(await sample('ball idle (2s)',()=>page.waitForTimeout(2000)));
  await page.evaluate(()=>{window.__aetherPlayground.setOpen(true);window.__aetherPlayground.navigate('engine');});
  await page.waitForTimeout(1400);
  await page.evaluate(()=>window.__aetherPlayground.shadow.querySelector('#counts button:last-child').click());
  results.push(await sample('10k queue scroll (2s)',()=>page.evaluate(async()=>{
    const q=window.__aetherPlayground.shadow.querySelector('#queue'),start=performance.now();
    await new Promise(resolve=>{function frame(now){const t=Math.min(1,(now-start)/2000);q.scrollTop=(q.scrollHeight-q.clientHeight)*t;if(t<1)requestAnimationFrame(frame);else resolve();}requestAnimationFrame(frame);});
  })));
  console.log(JSON.stringify({browser:browser.version(),viewport:'1440x900',results},null,2));
}finally{await browser.close();}
