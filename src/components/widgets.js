/** Generic Aether widgets; no merchant or storage dependencies. */
export function createVirtualQueue(container, {rowHeight=36, threshold=100, overscan=6, key=item=>item.id, render=(row,item)=>{row.textContent=String(item.label??item.id);}}={}) {
  let items=[], rows=new Map(), frame=0, disposed=false;
  const top=document.createElement('div'), bottom=document.createElement('div');
  top.setAttribute('aria-hidden','true'); bottom.setAttribute('aria-hidden','true');
  container.classList.add('aether-virtual-queue'); container.replaceChildren(top,bottom);
  function sync(){
    frame=0; if(disposed)return;
    const virtual=items.length>threshold;
    const start=virtual?Math.max(0,Math.floor(container.scrollTop/rowHeight)-overscan):0;
    const end=virtual?Math.min(items.length,Math.ceil((container.scrollTop+(container.clientHeight||180))/rowHeight)+overscan):items.length;
    const keep=new Set();
    let cursor=top;
    for(let i=start;i<end;i++){
      const item=items[i], id=key(item); keep.add(id);
      let entry=rows.get(id);
      if(!entry){const row=document.createElement('div');row.className='aether-queue-row';entry={row};rows.set(id,entry);}
      entry.row.style.height=rowHeight+'px';
      if(entry.item!==item){render(entry.row,item);entry.item=item;}
      if(cursor.nextSibling!==entry.row)cursor.after(entry.row); cursor=entry.row;
    }
    for(const [id,entry] of rows)if(!keep.has(id)){entry.row.remove();rows.delete(id);}
    top.style.height=start*rowHeight+'px'; bottom.style.height=(items.length-end)*rowHeight+'px';
  }
  const schedule=()=>{if(!frame&&!disposed)frame=requestAnimationFrame(sync);};
  container.addEventListener('scroll',schedule,{passive:true});
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null;observer?.observe(container);
  return {setItems(next){items=[...next];container.scrollTop=Math.min(container.scrollTop,Math.max(0,items.length*rowHeight-container.clientHeight));sync();},update(id,patch){items=items.map(item=>key(item)===id?{...item,...patch}:item);sync();},sync,get size(){return items.length;},get mounted(){return rows.size;},destroy(){disposed=true;cancelAnimationFrame(frame);observer?.disconnect();container.removeEventListener('scroll',schedule);rows.clear();container.replaceChildren();}};
}

export function createIncrementalLog(container,{limit=500}={}){
  container.classList.add('aether-incremental-log');container.setAttribute('role','log');
  const follow=()=>container.scrollHeight-container.clientHeight-container.scrollTop<24;
  return {append(message,type='info'){const atBottom=follow();const row=document.createElement('div');row.className='aether-log-row';row.dataset.level=type;row.textContent=String(message);container.append(row);while(container.children.length>limit)container.firstElementChild.remove();if(atBottom)container.scrollTop=container.scrollHeight;},bottom(){container.scrollTop=container.scrollHeight;},clear(){container.replaceChildren();},destroy(){container.replaceChildren();}};
}

const conditionalStates=new WeakMap();
export function setConditionalVisible(node,visible,{duration=240,immediate=false}={}){
  const old=conditionalStates.get(node);
  const wasHidden=node.hidden;
  const style=getComputedStyle(node),parent=node.parentElement,ps=parent&&getComputedStyle(parent);
  const gap=ps&&((ps.display.includes('flex')&&ps.flexDirection==='column')||ps.display.includes('grid'))&&Array.from(parent.children).some(n=>n!==node&&!n.hidden)?parseFloat(ps.rowGap)||0:0;
  const props=['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth','marginTop','marginBottom'];
  const from={height:(wasHidden?0:node.getBoundingClientRect().height)+'px',opacity:wasHidden?0:Number(style.opacity),overflow:'hidden',minHeight:'0px'};
  for(const prop of props)from[prop]=wasHidden?(prop==='marginBottom'?-gap+'px':'0px'):style[prop];
  if(old){old.onfinish=null;old.cancel();}
  conditionalStates.delete(node);
  node.hidden=false;
  if(immediate||!node.animate||document.hidden||window.matchMedia('(prefers-reduced-motion: reduce)').matches){node.hidden=!visible;return;}
  const natural=getComputedStyle(node),to={height:(visible?node.getBoundingClientRect().height:0)+'px',opacity:visible?1:0,overflow:'hidden',minHeight:'0px'};
  for(const prop of props)to[prop]=visible?natural[prop]:(prop==='marginBottom'?-gap+'px':'0px');
  const anim=node.animate([from,to],{duration,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
  conditionalStates.set(node,anim);
  anim.onfinish=()=>{if(conditionalStates.get(node)!==anim)return;node.hidden=!visible;conditionalStates.delete(node);anim.cancel();};
}
export function setConditionalGroup(nodes,flags,options){nodes.forEach((node,i)=>setConditionalVisible(node,!!flags[i],options));}

/** Aether calendar: Alpha22-style Monday-first, two-month range and popup. */
export function createDateRangePicker(container,{start='',end='',single=false,popup=false,min='',max='',onChange=()=>{}}={}){
  const abort=new AbortController(),signal=abort.signal;
  const panel=document.createElement('div'),header=document.createElement('div'),body=document.createElement('div'),result=document.createElement('div');
  const trigger=document.createElement('button');
  container.classList.add('aether-calendar');
  panel.className='aether-calendar-panel';header.className='aether-calendar-head';body.className='aether-calendar-body';result.className='aether-calendar-result';
  trigger.type='button';trigger.className='aether-input aether-calendar-trigger';trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-expanded','false');
  panel.append(header,body,result);
  const parse=day=>new Date(day+'T00:00:00Z'),iso=d=>d.toISOString().slice(0,10);
  const shift=(day,n)=>iso(new Date(parse(day).getTime()+n*86400000));
  const monthAt=(day,n=0)=>{const d=parse(day);return iso(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1)));};
  const today=new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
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
  function position(){if(!popup||panel.hidden)return;const a=trigger.getBoundingClientRect(),w=Math.min(single?300:530,window.innerWidth-16);panel.style.width=w+'px';panel.style.left=Math.max(8,Math.min(a.left,window.innerWidth-w-8))+'px';panel.style.top=Math.max(8,Math.min(a.bottom+6,window.innerHeight-panel.offsetHeight-8))+'px';}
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
  function open(){if(!popup||!panel.hidden)return;cursor=monthAt(start||min||today);panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');draw();}
  function scheduleClose(){clearTimeout(closeTimer);closeTimer=setTimeout(()=>{if(!first&&!panel.matches(':hover')&&!trigger.matches(':hover')&&!panel.contains(container.getRootNode().activeElement))close();},320);}
  if(popup){
    trigger.onclick=()=>{open();panel.querySelector('button:not(:disabled)')?.focus();};
    trigger.onpointerenter=()=>{clearTimeout(closeTimer);open();};trigger.onpointerleave=scheduleClose;
    panel.onpointerenter=()=>clearTimeout(closeTimer);panel.onpointerleave=scheduleClose;
    document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
    container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
    window.addEventListener('resize',position,{signal});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  }else body.onpointerleave=()=>paint();
  display();draw();
  return {get value(){return {start,end};},get pending(){return !!first;},setSideContent,open,close,restore(value){start=value.start||'';end=value.end||'';first='';cursor=monthAt(start||min||today);display();draw();},destroy(){close();abort.abort();container.replaceChildren();}};
}
/** Shared clock, one trigger and one three-column panel (no native selects). */
export function createTimePicker(container,{value='00:00',seconds=value.split(':').length===3,inline=false,onChange=()=>{}}={}){
  const abort=new AbortController(), signal=abort.signal;
  const normalize=v=>[23,59,59].slice(0,seconds?3:2).map((max,i)=>String(Math.max(0,Math.min(max,Math.trunc(Number(String(v).split(':')[i]))||0))).padStart(2,'0')).join(':');
  value=normalize(value);
  container.classList.add('aether-clock');
  const trigger=document.createElement('button'),panel=document.createElement('div');
  trigger.type='button';trigger.className='aether-input aether-clock-trigger';trigger.setAttribute('aria-haspopup','dialog');
  panel.className='aether-calendar-panel aether-clock-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','选择时间');
  const topLayer=!inline&&typeof panel.showPopover==='function';if(topLayer)panel.popover='manual';
  const columns=document.createElement('div');columns.className='aether-clock-columns';
  const lists=[];
  for(const [i,max] of [23,59,59].slice(0,seconds?3:2).entries()){
    const col=document.createElement('div'),label=document.createElement('span'),list=document.createElement('div');
    label.textContent=['时','分','秒'][i];list.className='aether-clock-list';list.setAttribute('aria-label',label.textContent);
    for(let n=0;n<=max;n++){const b=document.createElement('button');b.type='button';b.textContent=String(n).padStart(2,'0');b.onclick=()=>{const parts=value.split(':');parts[i]=b.textContent;value=parts.join(':');paint();onChange(value);};list.append(b);}
    col.append(label,list);columns.append(col);lists.push(list);
  }
  const done=document.createElement('button');done.type='button';done.className='aether-btn sm primary';done.textContent='确定';done.onclick=()=>{close();trigger.focus();};
  panel.append(columns,done);container.replaceChildren(trigger,panel);
  if(inline){panel.classList.add("is-inline");container.replaceChildren(panel);panel.hidden=false;done.hidden=true;}
  function paint(){trigger.textContent=value;lists.forEach((list,i)=>Array.from(list.children).forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===value.split(':')[i]))));}
  function position(){if(panel.hidden)return;const r=trigger.getBoundingClientRect(),w=Math.min(seconds?288:230,window.innerWidth-16);panel.style.width=w+'px';panel.style.left=Math.max(8,Math.min(r.left,window.innerWidth-w-8))+'px';panel.style.top=Math.max(8,Math.min(r.bottom+6,window.innerHeight-panel.offsetHeight-8))+'px';}
  function open(){if(!panel.hidden)return;panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');position();lists.forEach(list=>{const active=list.querySelector('[aria-pressed="true"]');list.scrollTop=active.offsetTop-list.clientHeight/2+active.offsetHeight/2;});}
  function close(){if(inline)return;if(topLayer&&panel.matches(':popover-open'))panel.hidePopover();panel.hidden=true;trigger.setAttribute('aria-expanded','false');}
  trigger.onclick=()=>panel.hidden?open():close();
  document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
  container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
  window.addEventListener('resize',position,{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  if(!inline)close();paint();
  return {get value(){return value;},open,close,restore(v){value=normalize(v);paint();},destroy(){close();abort.abort();container.replaceChildren();}};
}
/** Date and clock share one outer frame, reusing the individual pickers. */
export function createDateTimePicker(container,{date='',time='00:00:00',min='',max='',onChange=()=>{}}={}){
  container.classList.add('aether-datetime');
  const day=document.createElement('div'),clock=document.createElement('div');container.replaceChildren(day,clock);
  const emit=()=>onChange({date:calendar.value.start,time:picker.value});
  const calendar=createDateRangePicker(day,{start:date,end:date,single:true,popup:true,min,max,onChange:emit});
  const picker=createTimePicker(clock,{value:time,seconds:true,onChange:emit});
  return {get value(){return {date:calendar.value.start,time:picker.value};},restore(v){calendar.restore({start:v.date,end:v.date});picker.restore(v.time);},destroy(){calendar.destroy();picker.destroy();container.replaceChildren();}};
}
/** One fused range popup, with a shared calendar and start/end clock panes. */
export function createDateTimeRangePicker(container,{startDate='',endDate='',startTime='00:00:00',endTime='23:59:59',min='',max='',onChange=()=>{}}={}){
  const abort=new AbortController(),signal=abort.signal;
  let committed={startDate,endDate,startTime,endTime},draft={...committed},side='';
  const trigger=document.createElement('button'),panel=document.createElement('div'),dateHost=document.createElement('div'),timeHost=document.createElement('div'),foot=document.createElement('div'),error=document.createElement('div');
  container.classList.add('aether-calendar','aether-datetime-range');
  trigger.type='button';trigger.className='aether-input aether-calendar-trigger';trigger.setAttribute('aria-haspopup','dialog');
  panel.className='aether-calendar-panel aether-fused-panel is-popup';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','选择日期时间范围');
  const topLayer=typeof panel.showPopover==='function';if(topLayer)panel.popover='manual';
  foot.className='aether-fused-preview';error.className='aether-fused-error';error.setAttribute('role','alert');
  const calendar=createDateRangePicker(dateHost,{start:startDate,end:endDate,min,max,onChange:({start,end})=>{draft.startDate=start;draft.endDate=end;paint();}});
  timeHost.classList.add('aether-fused-clock-side');
  const clock=createTimePicker(timeHost,{value:startTime,seconds:true,inline:true,onChange:v=>{draft[side+'Time']=v;paint();}});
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
  function paint(){trigger.textContent=committed.startDate?committed.startDate+' '+committed.startTime+' ～ '+committed.endDate+' '+committed.endTime:'开始日期时间 —— 结束日期时间';for(const {key,type,b} of buttons){b.textContent=draft[key+type]||(type==='Date'?'选择日期':'00:00:00');b.setAttribute('aria-pressed',String(type==='Time'?side===key:side!==key));}error.textContent='';}
  function position(){if(panel.hidden)return;const r=trigger.getBoundingClientRect(),w=Math.min(550,window.innerWidth-16);panel.style.width=w+'px';panel.style.left=Math.max(8,Math.min(r.left,window.innerWidth-w-8))+'px';panel.style.top=Math.max(8,Math.min(r.bottom+6,window.innerHeight-panel.offsetHeight-8))+'px';}
  function open(){if(!panel.hidden)return;draft={...committed};side='';calendar.setSideContent(0,null);calendar.restore({start:draft.startDate,end:draft.endDate});panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');paint();position();}
  function close(){if(topLayer&&panel.matches(':popover-open'))panel.hidePopover();panel.hidden=true;trigger.setAttribute('aria-expanded','false');paint();}
  trigger.onclick=()=>panel.hidden?open():close();
  document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
  container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
  window.addEventListener('resize',position,{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  close();
  return {get value(){return {...committed};},open,close,restore(v){committed={...committed,...v};draft={...committed};close();},destroy(){close();abort.abort();calendar.destroy();clock.destroy();container.replaceChildren();}};
}
/** One continuous physical thumb, including unequal option widths and rapid retargeting. */
export function createSegmentedControl(container,options,{value=options[0]?.value,onChange=()=>{}}={}){
  container.classList.add('aether-segment','has-slider');const buttons=[];
  const slider=document.createElement('span');slider.className='aether-segment-slider';slider.setAttribute('aria-hidden','true');
  let initialized=false,disposed=false;
  function sync(){
    const b=buttons.find(([,o])=>o.value===value)?.[0];
    if(!b||!b.offsetWidth)return;
    slider.style.width=b.offsetWidth+'px';slider.style.height=b.offsetHeight+'px';
    slider.style.transform='translate3d('+b.offsetLeft+'px,'+b.offsetTop+'px,0)';
    if(!initialized){initialized=true;slider.getBoundingClientRect();container.classList.add('slider-ready');}
  }
  function select(next){if(disposed||!options.some(o=>o.value===next))return;value=next;buttons.forEach(([b,o])=>{b.classList.toggle('active',o.value===value);b.setAttribute('aria-pressed',String(o.value===value));});sync();}
  container.replaceChildren(slider);
  for(const option of options){const b=document.createElement('button');b.type='button';b.className='aether-segment-btn';b.textContent=option.label;b.addEventListener('click',()=>{select(option.value);onChange(value);});buttons.push([b,option]);container.append(b);}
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
  for(const [k,label] of actions){const b=document.createElement('button');b.type='button';b.className='aether-btn'+(k==='start'?' primary':'');b.textContent=label;b.addEventListener('click',()=>onAction(k));buttons.set(k,b);container.append(b);}
  setState(state);return {setState,get state(){return state;},destroy(){container.replaceChildren();}};
}
