export { setConditionalVisible, setConditionalGroup } from "../motion/conditional.js";
/** Generic Aether widgets; no merchant or storage dependencies. */
/** Prefix height index: logarithmic offset lookup and row resize. */
class QueueHeightIndex {
  constructor(values){this.values=values;this.tree=new Float64Array(values.length+1);for(let i=1;i<=values.length;i++){this.tree[i]+=values[i-1];const parent=i+(i&-i);if(parent<=values.length)this.tree[parent]+=this.tree[i];}}
  prefix(count){let sum=0;for(let i=count;i>0;i-=i&-i)sum+=this.tree[i];return sum;}
  set(index,value){const delta=value-this.values[index];if(!delta)return;this.values[index]=value;for(let i=index+1;i<this.tree.length;i+=i&-i)this.tree[i]+=delta;}
  at(offset){let i=0,sum=0,step=1;while(step*2<this.tree.length)step*=2;for(;step;step=Math.floor(step/2)){const next=i+step;if(next<this.tree.length&&sum+this.tree[next]<=offset){i=next;sum+=this.tree[next];}}return Math.min(i,Math.max(0,this.values.length-1));}
}
export function createVirtualQueue(container, {
  rowHeight=36, estimatedRowHeight=48, threshold=100, overscan=6,
  key=item=>item.id, render=(row,item)=>{row.textContent=String(item.label??item.id);}
}={}) {
  let items=[], rows=new Map(), indices=new Map(), frame=0, disposed=false;
  const auto=rowHeight==='auto',variable=auto||typeof rowHeight==='function';
  const validHeight=value=>Number.isFinite(value)&&value>0?value:48;
  const fixed=validHeight(rowHeight),estimate=validHeight(estimatedRowHeight);
  const heightOf=(item)=>auto?estimate:validHeight(typeof rowHeight==='function'?rowHeight(item):rowHeight);
  let heights=new QueueHeightIndex([]);
  const top=document.createElement('div'), bottom=document.createElement('div');
  top.setAttribute('aria-hidden','true'); bottom.setAttribute('aria-hidden','true');
  container.classList.add('aether-virtual-queue');container.replaceChildren(top,bottom);
  const offset=index=>variable?heights.prefix(index):index*fixed;
  const indexAt=value=>variable?heights.at(value):Math.min(Math.max(0,items.length-1),Math.floor(value/fixed));
  const rowIds=new WeakMap();
  const schedule=()=>{if(!frame&&!disposed)frame=requestAnimationFrame(sync);};
  const measure=auto&&typeof ResizeObserver==='function'?new ResizeObserver(entries=>{
    if(disposed||!items.length)return;
    const anchor=indexAt(container.scrollTop),inset=container.scrollTop-offset(anchor);
    let changed=false;
    for(const entry of entries){
      const id=rowIds.get(entry.target),index=indices.get(id);
      if(index===undefined||rows.get(id)?.row!==entry.target)continue;
      const actual=entry.borderBoxSize?.[0]?.blockSize??entry.target.getBoundingClientRect().height;
      if(actual>0&&Math.abs(actual-heights.values[index])>.5){heights.set(index,actual);changed=true;}
    }
    if(changed){const next=offset(anchor)+Math.min(inset,Math.max(0,heights.values[anchor]-1));sync();container.scrollTop=next;schedule();}
  }):null;
  function sync(){
    if(frame){cancelAnimationFrame(frame);frame=0;}if(disposed)return;
    const virtual=items.length>threshold;
    const start=virtual?Math.max(0,indexAt(container.scrollTop)-overscan):0;
    const end=virtual?Math.min(items.length,indexAt(container.scrollTop+(container.clientHeight||180))+1+overscan):items.length;
    const keep=new Set();let cursor=top;
    for(let i=start;i<end;i++){
      const item=items[i],id=key(item);keep.add(id);let entry=rows.get(id);
      if(!entry){const row=document.createElement('div');row.className='aether-queue-row';entry={row};rows.set(id,entry);rowIds.set(row,id);if(auto){row.style.height='auto';row.style.minHeight='1px';row.classList.add('aether-queue-row-auto');measure?.observe(row);}}
      if(!auto)entry.row.style.height=(variable?heights.values[i]:fixed)+'px';
      if(entry.item!==item){render(entry.row,item);entry.item=item;}
      if(cursor.nextSibling!==entry.row)cursor.after(entry.row);cursor=entry.row;
    }
    for(const [id,entry] of rows)if(!keep.has(id)){measure?.unobserve(entry.row);entry.row.remove();rows.delete(id);}
    top.style.height=offset(start)+'px';bottom.style.height=(offset(items.length)-offset(end))+'px';
  }
  container.addEventListener('scroll',schedule,{passive:true});
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null;observer?.observe(container);
  return {
    setItems(next){if(disposed)return;const oldIndices=indices,oldHeights=heights;items=[...next];indices=new Map(items.map((item,index)=>[key(item),index]));if(variable)heights=new QueueHeightIndex(items.map(item=>auto?(oldHeights.values[oldIndices.get(key(item))]??estimate):heightOf(item)));const wanted=Math.min(container.scrollTop,Math.max(0,offset(items.length)-container.clientHeight));sync();if(Math.abs(container.scrollTop-wanted)>.5){container.scrollTop=wanted;sync();}},
    update(id,patch){const index=indices.get(id);if(index===undefined||disposed)return;const item={...items[index],...patch},nextId=key(item);if(nextId!==id){indices.delete(id);indices.set(nextId,index);}items[index]=item;const anchor=indexAt(container.scrollTop),inset=container.scrollTop-offset(anchor);const before=offset(items.length);if(variable&&!auto)heights.set(index,heightOf(item));if(before!==offset(items.length)){sync();container.scrollTop=offset(anchor)+Math.max(0,Math.min(inset,heights.values[anchor]-1));schedule();}else if(rows.has(id)||rows.has(nextId))sync();},
    sync,get size(){return items.length;},get mounted(){return rows.size;},get totalHeight(){return offset(items.length);},
    destroy(){disposed=true;cancelAnimationFrame(frame);observer?.disconnect();measure?.disconnect();container.removeEventListener('scroll',schedule);rows.clear();indices.clear();items=[];heights=new QueueHeightIndex([]);container.replaceChildren();}
  };
}

export function createIncrementalLog(container,{limit=500}={}){
  container.classList.add('aether-incremental-log');container.setAttribute('role','log');
  const follow=()=>container.scrollHeight-container.clientHeight-container.scrollTop<24;
  return {append(message,type='info'){const atBottom=follow();const row=document.createElement('div');row.className='aether-log-row';row.dataset.level=type;row.textContent=String(message);container.append(row);while(container.children.length>limit)container.firstElementChild.remove();if(atBottom)container.scrollTop=container.scrollHeight;},bottom(){container.scrollTop=container.scrollHeight;},clear(){container.replaceChildren();},destroy(){container.replaceChildren();}};
}

/** Fixed popup geometry, shared by date, time and fused date-time pickers. */
export function computePopupPosition(anchor,{width,height,viewportWidth,viewportHeight,gutter=8,gap=6}){
  const w=Math.min(width,Math.max(1,viewportWidth-gutter*2));
  const below=viewportHeight-anchor.bottom-gap-gutter;
  const above=anchor.top-gap-gutter;
  const preferred=below<height&&above>below?anchor.top-gap-height:anchor.bottom+gap;
  return {width:w,left:Math.max(gutter,Math.min(anchor.left,viewportWidth-w-gutter)),top:Math.max(gutter,Math.min(preferred,viewportHeight-height-gutter))};
}
const popupRootBindings=new WeakMap();
function previewPopupPlacement(trigger,panel,estimatedHeight){
  if(!trigger.isConnected)return;
  const anchor=trigger.getBoundingClientRect();
  const below=window.innerHeight-anchor.bottom-14,above=anchor.top-14;
  panel.dataset.placement=below<estimatedHeight&&above>below?'top':'bottom';
}
function positionAnchoredPopup(trigger,panel,width){
  if(panel.hidden||!trigger.isConnected)return;
  popupRootBindings.get(panel)?.();
  const vw=window.innerWidth,vh=window.innerHeight;
  panel.style.width=Math.min(width,Math.max(1,vw-16))+'px';
  const anchor=trigger.getBoundingClientRect();
  const result=computePopupPosition(anchor,{width,height:panel.offsetHeight,viewportWidth:vw,viewportHeight:vh});
  panel.dataset.placement=result.top<anchor.top?'top':'bottom';
  panel.style.left=result.left+'px';panel.style.top=result.top+'px';
}
function trackAnchoredPopup(container,trigger,panel,position,close,signal){
  let frame=0;
  const schedule=event=>{
    if(panel.hidden||event?.composedPath?.().includes(panel)||frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;if(panel.hidden)return;
      if(!trigger.isConnected){close();return;}
      const rect=trigger.getBoundingClientRect();
      const stage=trigger.closest('.aether-content, .content');
      const bounds=stage?.getBoundingClientRect()||{top:0,left:0,right:window.innerWidth,bottom:window.innerHeight};
      if(rect.bottom<=Math.max(0,bounds.top)||rect.top>=Math.min(window.innerHeight,bounds.bottom)||rect.right<=Math.max(0,bounds.left)||rect.left>=Math.min(window.innerWidth,bounds.right)){close();return;}
      position();
    });
  };
  let root=null;
  const bindRoot=()=>{const next=container.getRootNode();if(next===root)return;root?.removeEventListener('scroll',schedule,true);root=next;root.addEventListener('scroll',schedule,{capture:true,passive:true,signal});};
  popupRootBindings.set(panel,bindRoot);bindRoot();
  window.addEventListener('scroll',schedule,{capture:true,passive:true,signal});
  window.addEventListener('resize',schedule,{signal});
  window.visualViewport?.addEventListener('resize',schedule,{signal});
  signal.addEventListener('abort',()=>{cancelAnimationFrame(frame);popupRootBindings.delete(panel);},{once:true});
}
function todayInTimeZone(timeZone){
  const opts={year:'numeric',month:'2-digit',day:'2-digit'};
  if(timeZone)opts.timeZone=timeZone;
  try{return new Intl.DateTimeFormat('sv-SE',opts).format(new Date());}
  catch{return new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
}
/** Aether calendar: Monday-first single-month and two-month range picker (inline or popup). */
export function createDateRangePicker(container,{start='',end='',single=false,popup=false,min='',max='',timeZone='',onChange=()=>{}}={}){
  const abort=new AbortController(),signal=abort.signal;
  const panel=document.createElement('div'),header=document.createElement('div'),body=document.createElement('div'),result=document.createElement('div');
  const trigger=document.createElement('button');
  container.classList.add('aether-calendar');
  panel.className='aether-calendar-panel';panel.dataset.aetherNoSpring='1';header.className='aether-calendar-head';body.className='aether-calendar-body';result.className='aether-calendar-result';
  trigger.type='button';trigger.className='aether-input aether-calendar-trigger';trigger.dataset.aetherNoSpring='1';trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-expanded','false');
  panel.append(header,body,result);
  const parse=day=>new Date(day+'T00:00:00Z'),iso=d=>d.toISOString().slice(0,10);
  const shift=(day,n)=>iso(new Date(parse(day).getTime()+n*86400000));
  const monthAt=(day,n=0)=>{const d=parse(day);return iso(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1)));};
  const today=todayInTimeZone(timeZone);
  let cursor=monthAt(start||min||today),first='',closeTimer,sideContent=null;
  container.replaceChildren();
  const label=day=>day.slice(0,4)+'年 '+Number(day.slice(5,7))+'月';
  const topLayer=popup&&typeof panel.showPopover==='function';
  if(topLayer)panel.popover='manual';
  if(popup){panel.classList.add('is-popup');panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label',single?'选择日期':'选择日期范围');container.append(trigger,panel);}
  else container.append(panel);
  function display(){const full=start?(single?start:start+' ～ '+(end||'选择结束日期')):(single?'选择日期':'开始日期 —— 结束日期');trigger.textContent=full;trigger.title=full;result.textContent=full;}
  function paint(hover=first){
    const pair=first?[first,hover||first].sort():[start,end||start];
    panel.classList.toggle('range-preview',!!first);
    for(const cell of body.querySelectorAll('button[data-day]')){
      const day=cell.dataset.day,valid=!cell.disabled,band=valid&&!!pair[0]&&day>=pair[0]&&day<=pair[1];
      cell.classList.toggle('in-range',band);cell.classList.toggle('endpoint',band&&pair.includes(day));
      cell.classList.toggle('range-start',band&&day===pair[0]);cell.classList.toggle('range-end',band&&day===pair[1]);
      cell.setAttribute('aria-pressed',String(band&&pair.includes(day)));
    }
  }
  function close(){clearTimeout(closeTimer);first='';if(!popup){paint();return;}if(topLayer&&panel.matches(':popover-open'))panel.hidePopover();panel.hidden=true;trigger.setAttribute('aria-expanded','false');}
  function position(){
    if(!popup)return;
    const width=Math.min(single?300:530,Math.max(1,window.innerWidth-16));
    panel.dataset.layout=!single&&width<420?'stack':'dual';
    positionAnchoredPopup(trigger,panel,single?300:530);
  }
  function choose(day){if(!single&&!first){first=day;paint(day);return;}[start,end]=single?[day,day]:[first,day].sort();first='';display();paint();if(popup){close();trigger.focus();}onChange({start,end});}
  function draw(){
    header.replaceChildren();body.replaceChildren();
    function nav(symbol,name,offset){const btn=document.createElement('button');btn.type='button';btn.textContent=symbol;btn.className='aether-calendar-nav';btn.setAttribute('aria-label',name);const next=monthAt(cursor,offset);btn.disabled=!!((min&&next<monthAt(min))||(max&&next>monthAt(max)));btn.onclick=()=>{cursor=next;draw();header.querySelector('[aria-label="'+name+'"]')?.focus();};header.append(btn);}
    nav('«','上一年',-12);nav('‹','上一月',-1);
    const title=document.createElement('strong');title.textContent=single?label(cursor):label(cursor)+' · '+label(monthAt(cursor,1));header.append(title);
    nav('›','下一月',1);nav('»','下一年',12);
    for(const month of single?[cursor]:[cursor,monthAt(cursor,1)]){
      const grid=document.createElement('div');grid.className='aether-calendar-grid';body.append(grid);
      for(const weekday of '一二三四五六日'){const el=document.createElement('span');el.textContent=weekday;grid.append(el);}
      const monday=shift(month,1-(parse(month).getUTCDay()||7));
      for(let i=0;i<42;i++){const day=shift(monday,i),b=document.createElement('button');b.type='button';b.className='aether-calendar-day';b.dataset.day=day;b.textContent=Number(day.slice(-2));b.setAttribute('aria-label',day);
        const outside=day.slice(0,7)!==month.slice(0,7);b.disabled=outside||!!(min&&day<min)||!!(max&&day>max);b.classList.toggle('outside',outside);b.classList.toggle('today',day===today);
        b.onclick=()=>choose(day);b.onpointerenter=b.onfocus=()=>{if(!b.disabled)paint(day);};grid.append(b);}
    }
    applySideContent();paint();position();
  }
  function applySideContent(){
    const grids=Array.from(body.querySelectorAll(".aether-calendar-grid"));
    for(const grid of grids)grid.hidden=false;
    if(!sideContent)return;
    const grid=grids[sideContent.index];if(grid){grid.hidden=true;grid.after(sideContent.node);}
  }
  function setSideContent(index,node){if(sideContent)sideContent.node.remove();sideContent=node?{index,node}:null;applySideContent();}
  function open(){if(!popup||!panel.hidden)return;cursor=monthAt(start||min||today);previewPopupPlacement(trigger,panel,330);panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');draw();}
  function scheduleClose(){clearTimeout(closeTimer);closeTimer=setTimeout(()=>{if(!first&&!panel.matches(':hover')&&!trigger.matches(':hover')&&!panel.contains(container.getRootNode().activeElement))close();},320);}
  if(popup){
    trigger.onclick=()=>{if(panel.hidden){open();panel.querySelector('button:not(:disabled)')?.focus();}else close();};
    trigger.onpointerenter=()=>clearTimeout(closeTimer);
    trigger.onpointerleave=scheduleClose;
    panel.onpointerenter=()=>clearTimeout(closeTimer);
    panel.onpointerleave=scheduleClose;
    document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
    container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
    trackAnchoredPopup(container,trigger,panel,position,close,signal);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  }else body.onpointerleave=()=>paint();
  display();draw();
  return {get value(){return {start,end};},get pending(){return !!first;},setSideContent,open,close,restore(value){start=value.start||'';end=value.end||'';first='';cursor=monthAt(start||min||today);display();draw();},destroy(){close();abort.abort();container.replaceChildren();}};
}
/** Shared clock: one trigger and 2/3-column panel with optional minuteStep and min/max bounds. */
export function createTimePicker(container,{value='00:00',seconds=value.split(':').length===3,inline=false,minuteStep=1,minTime='',maxTime='',onChange=()=>{}}={}){
  const abort=new AbortController(), signal=abort.signal;
  const step=Number.isInteger(minuteStep)&&minuteStep>=1&&minuteStep<=60?minuteStep:1;
  const toSecs=t=>{if(!t)return null;const p=String(t).split(':').map(n=>Number(n));if(p.some(n=>!Number.isFinite(n)))return null;return Math.max(0,Math.min(86399,(p[0]||0)*3600+(p[1]||0)*60+(p[2]||0)));};
  const normalize=v=>[23,59,59].slice(0,seconds?3:2).map((max,i)=>{
    let n=Math.max(0,Math.min(max,Math.trunc(Number(String(v).split(':')[i]))||0));
    if(i===1&&step>1)n=Math.floor(n/step)*step;
    return String(n).padStart(2,'0');
  }).join(':');
  value=normalize(value);
  let minS=toSecs(minTime),maxS=toSecs(maxTime);
  container.classList.add('aether-clock');
  const trigger=document.createElement('button'),panel=document.createElement('div');
  trigger.type='button';trigger.className='aether-input aether-clock-trigger';trigger.dataset.aetherNoSpring='1';trigger.setAttribute('aria-haspopup','dialog');
  panel.className='aether-calendar-panel aether-clock-panel'+(inline?'':' is-popup');panel.dataset.aetherNoSpring='1';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','选择时间');
  const topLayer=!inline&&typeof panel.showPopover==='function';if(topLayer)panel.popover='manual';
  const columns=document.createElement('div');columns.className='aether-clock-columns';
  const lists=[];
  for(const [i,max] of [23,59,59].slice(0,seconds?3:2).entries()){
    const col=document.createElement('div'),label=document.createElement('span'),list=document.createElement('div');
    label.textContent=['时','分','秒'][i];list.className='aether-clock-list';list.setAttribute('aria-label',label.textContent);
    const inc=i===1?step:1;
    for(let n=0;n<=max;n+=inc){const b=document.createElement('button');b.type='button';b.textContent=String(n).padStart(2,'0');b.dataset.unit=String(n);b.onclick=()=>{if(b.disabled)return;const parts=value.split(':');parts[i]=b.textContent;value=parts.join(':');paint();onChange(value);};list.append(b);}
    col.append(label,list);columns.append(col);lists.push(list);
  }
  const done=document.createElement('button');done.type='button';done.className='aether-btn sm primary';done.textContent='确定';done.onclick=()=>{close();trigger.focus();};
  panel.append(columns,done);container.replaceChildren(trigger,panel);
  if(inline){panel.classList.add("is-inline");container.replaceChildren(panel);panel.hidden=false;done.hidden=true;}
  function paint(){
    const parts=value.split(':').map(n=>Number(n)||0);
    const [curH,curM]=parts;
    trigger.textContent=value;
    lists.forEach((list,i)=>Array.from(list.children).forEach(b=>{
      const n=Number(b.dataset.unit);
      b.setAttribute('aria-pressed',String(b.textContent===value.split(':')[i]));
      let blocked=false;
      if(minS!==null||maxS!==null){
        if(i===0)blocked=(minS!==null&&n*3600+3599<minS)||(maxS!==null&&n*3600>maxS);
        else if(i===1)blocked=(minS!==null&&curH*3600+n*60+59<minS)||(maxS!==null&&curH*3600+n*60>maxS);
        else blocked=(minS!==null&&curH*3600+curM*60+n<minS)||(maxS!==null&&curH*3600+curM*60+n>maxS);
      }
      b.disabled=blocked;
    }));
  }
  function setBounds(next={}){
    if('minTime' in next)minS=toSecs(next.minTime);
    if('maxTime' in next)maxS=toSecs(next.maxTime);
    paint();
  }
  function position(){if(!inline)positionAnchoredPopup(trigger,panel,seconds?288:230);}
  let closeTimer;
  function open(){clearTimeout(closeTimer);if(!panel.hidden)return;if(!inline)previewPopupPlacement(trigger,panel,290);panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');position();lists.forEach(list=>{const active=list.querySelector('[aria-pressed="true"]');if(active)list.scrollTop=active.offsetTop-list.clientHeight/2+active.offsetHeight/2;});}
  function close(){clearTimeout(closeTimer);if(inline)return;if(topLayer&&panel.matches(':popover-open'))panel.hidePopover();panel.hidden=true;trigger.setAttribute('aria-expanded','false');}
  function scheduleClose(){clearTimeout(closeTimer);closeTimer=setTimeout(()=>{if(!panel.hidden&&!panel.matches(':hover')&&!trigger.matches(':hover'))close();},260);}
  trigger.onclick=()=>panel.hidden?open():close();
  if(!inline){
    trigger.onpointerenter=()=>clearTimeout(closeTimer);
    trigger.onpointerleave=scheduleClose;
    panel.onpointerenter=()=>clearTimeout(closeTimer);
    panel.onpointerleave=scheduleClose;
  }
  document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
  container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
  if(!inline)trackAnchoredPopup(container,trigger,panel,position,close,signal);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  if(!inline)close();paint();
  return {get value(){return value;},open,close,setBounds,restore(v){value=normalize(v);paint();},destroy(){close();abort.abort();container.replaceChildren();}};
}
/** Date and clock share one outer frame, reusing the individual pickers. */
export function createDateTimePicker(container,{date='',time='00:00:00',seconds=true,minuteStep=1,min='',max='',minTime='',maxTime='',timeZone='',onChange=()=>{}}={}){
  container.classList.add('aether-datetime');
  const day=document.createElement('div'),clock=document.createElement('div');container.replaceChildren(day,clock);
  const emit=()=>onChange({date:calendar.value.start,time:picker.value});
  const calendar=createDateRangePicker(day,{start:date,end:date,single:true,popup:true,min,max,timeZone,onChange:emit});
  const picker=createTimePicker(clock,{value:time,seconds,minuteStep,minTime,maxTime,onChange:emit});
  return {get value(){return {date:calendar.value.start,time:picker.value};},restore(v){calendar.restore({start:v.date,end:v.date});picker.restore(v.time);},destroy(){calendar.destroy();picker.destroy();container.replaceChildren();}};
}
/** One fused range popup, with a shared calendar and start/end clock panes. */
export function createDateTimeRangePicker(container,{startDate='',endDate='',startTime='',endTime='',seconds=true,minuteStep=1,min='',max='',timeZone='',onChange=()=>{}}={}){
  const abort=new AbortController(),signal=abort.signal;
  const fallbackStart=seconds?'00:00:00':'00:00';
  const fallbackEnd=seconds?'23:59:59':'23:59';
  const normalizeTime=(t,fallback)=>{
    const raw=String(t||fallback);
    const parts=raw.split(':').map(n=>String(Math.max(0,Math.trunc(Number(n))||0)).padStart(2,'0'));
    return seconds?[parts[0]||'00',parts[1]||'00',parts[2]||'00'].join(':'):[parts[0]||'00',parts[1]||'00'].join(':');
  };
  let committed={startDate,endDate,startTime:normalizeTime(startTime,fallbackStart),endTime:normalizeTime(endTime,fallbackEnd)},draft={...committed},side='';
  const trigger=document.createElement('button'),panel=document.createElement('div'),dateHost=document.createElement('div'),timeHost=document.createElement('div'),foot=document.createElement('div'),error=document.createElement('div');
  container.classList.add('aether-calendar','aether-datetime-range');
  trigger.type='button';trigger.className='aether-input aether-calendar-trigger';trigger.dataset.aetherNoSpring='1';trigger.setAttribute('aria-haspopup','dialog');
  panel.className='aether-calendar-panel aether-fused-panel is-popup';panel.dataset.aetherNoSpring='1';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','选择日期时间范围');
  const topLayer=typeof panel.showPopover==='function';if(topLayer)panel.popover='manual';
  foot.className='aether-fused-preview';error.className='aether-fused-error';error.setAttribute('role','alert');
  const calendar=createDateRangePicker(dateHost,{start:startDate,end:endDate,min,max,timeZone,onChange:({start,end})=>{draft.startDate=start;draft.endDate=end;paint();}});
  timeHost.classList.add('aether-fused-clock-side');
  const clock=createTimePicker(timeHost,{value:committed.startTime,seconds,minuteStep,inline:true,onChange:v=>{draft[side+'Time']=v;paint();}});
  const buttons=[];
  for(const key of ['start','end']){
    const group=document.createElement('div');group.className='aether-fused-side';
    for(const type of ['Date','Time']){
      const b=document.createElement('button');b.type='button';b.className='aether-fused-part';b.onclick=()=>{side=type==='Time'?key:'';calendar.setSideContent(side==='end'?1:0,side?timeHost:null);if(side){timeHost.setAttribute('aria-label',side==='start'?'开始时间':'结束时间');clock.restore(draft[side+'Time']);for(const list of timeHost.querySelectorAll('.aether-clock-list')){const active=list.querySelector('[aria-pressed=true]');if(active)list.scrollTop=active.offsetTop-list.clientHeight/2+active.offsetHeight/2;}}paint();position();};buttons.push({key,type,b});group.append(b);
    }foot.append(group);
  }
  const done=document.createElement('button');done.type='button';done.className='aether-btn primary';done.textContent='确定';
  done.onclick=()=>{if(calendar.pending||!draft.startDate||!draft.endDate||draft.startDate+'T'+draft.startTime>draft.endDate+'T'+draft.endTime){error.textContent='请选择有效的开始和结束日期时间';return;}committed={...draft};close();onChange({...committed});trigger.focus();};
  panel.append(dateHost,foot,error,done);container.replaceChildren(trigger,panel);
  function paint(){trigger.textContent=committed.startDate?committed.startDate+' '+committed.startTime+' ～ '+committed.endDate+' '+committed.endTime:'开始日期时间 —— 结束日期时间';for(const {key,type,b} of buttons){b.textContent=draft[key+type]||(type==='Date'?'选择日期':fallbackStart);b.setAttribute('aria-pressed',String(type==='Time'?side===key:side!==key));}error.textContent='';}
  function position(){positionAnchoredPopup(trigger,panel,550);}
  function open(){if(!panel.hidden)return;draft={...committed};side='';calendar.setSideContent(0,null);calendar.restore({start:draft.startDate,end:draft.endDate});previewPopupPlacement(trigger,panel,430);panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');paint();position();}
  function close(){if(topLayer&&panel.matches(':popover-open'))panel.hidePopover();panel.hidden=true;trigger.setAttribute('aria-expanded','false');paint();}
  trigger.onclick=()=>panel.hidden?open():close();
  document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
  container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
  trackAnchoredPopup(container,trigger,panel,position,close,signal);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  close();
  return {get value(){return {...committed};},open,close,restore(v){committed={...committed,...v,startTime:normalizeTime(v?.startTime??committed.startTime,fallbackStart),endTime:normalizeTime(v?.endTime??committed.endTime,fallbackEnd)};draft={...committed};close();},destroy(){close();abort.abort();calendar.destroy();clock.destroy();container.replaceChildren();}};
}
/** One continuous physical thumb, including unequal option widths and rapid retargeting. */
export function createSegmentedControl(container,options,{value=options[0]?.value,onChange=()=>{},hoverPreview=true}={}){
  container.classList.add('aether-segment','has-slider');const buttons=[];
  const slider=document.createElement('span');slider.className='aether-segment-slider';slider.setAttribute('aria-hidden','true');
  const preview=document.createElement('span');preview.className='aether-segment-preview';preview.setAttribute('aria-hidden','true');
  let initialized=false,disposed=false,hovered=null;
  function position(el,b){el.style.width=b.offsetWidth+'px';el.style.height=b.offsetHeight+'px';el.style.transform='translate3d('+b.offsetLeft+'px,'+b.offsetTop+'px,0)';}
  function syncPreview(){const b=hovered;preview.classList.toggle('visible',!!b&&!b.classList.contains('active'));if(b)position(preview,b);}
  function sync(){
    const b=buttons.find(([,o])=>o.value===value)?.[0];
    if(!b||!b.offsetWidth)return;
    slider.style.width=b.offsetWidth+'px';slider.style.height=b.offsetHeight+'px';
    slider.style.transform='translate3d('+b.offsetLeft+'px,'+b.offsetTop+'px,0)';
    if(!initialized){initialized=true;slider.getBoundingClientRect();container.classList.add('slider-ready');}syncPreview();
  }
  function select(next){if(disposed||!options.some(o=>o.value===next))return;value=next;buttons.forEach(([b,o])=>{b.classList.toggle('active',o.value===value);b.setAttribute('aria-pressed',String(o.value===value));});sync();}
  container.replaceChildren(preview,slider);
  for(const option of options){const b=document.createElement('button');b.type='button';b.className='aether-segment-btn';b.textContent=option.label;b.addEventListener('click',()=>{select(option.value);onChange(value);});if(hoverPreview){b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&matchMedia('(hover: hover) and (pointer: fine)').matches){hovered=b;syncPreview();}});b.addEventListener('pointerleave',()=>{if(hovered===b){hovered=null;syncPreview();}});}buttons.push([b,option]);container.append(b);}
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(sync):null;
  observer?.observe(container);buttons.forEach(([b])=>observer?.observe(b));
  select(value);
  return {select,get value(){return value;},destroy(){disposed=true;observer?.disconnect();container.classList.remove('has-slider','slider-ready');container.replaceChildren();}};
}
export function createTaskToolbar(container,{onAction=()=>{}}={}){
  const actions=[['start','开始'],['pause','暂停'],['resume','继续'],['stop','停止']];
  let state='idle';const buttons=new Map();container.replaceChildren();
  const enabled={idle:['start'],running:['pause','stop'],paused:['resume','stop']};
  function setState(next){if(!enabled[next])return;state=next;for(const [k,b] of buttons)b.disabled=!enabled[state].includes(k);}
  for(const [k,label] of actions){const b=document.createElement('button');b.type='button';b.className='aether-btn'+(k==='start'?' primary':'');b.textContent=label;b.dataset.action=k;b.addEventListener('click',()=>onAction(k));buttons.set(k,b);container.append(b);}
  setState(state);return {setState,get state(){return state;},destroy(){container.replaceChildren();}};
}
