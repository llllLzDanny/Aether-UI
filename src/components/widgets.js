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
  const from=node.hidden?0:node.getBoundingClientRect().height;
  const opacity=node.hidden?0:Number(getComputedStyle(node).opacity);
  if(old){old.onfinish=null;old.cancel();}
  conditionalStates.delete(node);
  node.hidden=false;
  if(immediate||!node.animate||document.hidden||window.matchMedia('(prefers-reduced-motion: reduce)').matches){node.hidden=!visible;return;}
  const to=visible?node.getBoundingClientRect().height:0;
  const anim=node.animate([{height:from+'px',opacity,overflow:'hidden'},{height:to+'px',opacity:visible?1:0,overflow:'hidden'}],{duration,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
  conditionalStates.set(node,anim);
  anim.onfinish=()=>{if(conditionalStates.get(node)!==anim)return;node.hidden=!visible;conditionalStates.delete(node);anim.cancel();};
}
export function setConditionalGroup(nodes,flags,options){nodes.forEach((node,i)=>setConditionalVisible(node,!!flags[i],options));}

/** Local-calendar range picker, including endpoint and continuous range styling. */
export function createDateRangePicker(container,{start='',end='',onChange=()=>{}}={}){
  const header=document.createElement('div'), grid=document.createElement('div'), result=document.createElement('div');
  header.className='aether-row';grid.className='aether-calendar-grid';container.classList.add('aether-calendar');
  const month=document.createElement('select'), year=document.createElement('select');
  month.className=year.className='aether-select';month.setAttribute('aria-label','月份');year.setAttribute('aria-label','年份');
  const today=new Date();let cursor=start?new Date(start+'T12:00:00'):today;let pickingEnd=false;
  const format=(y,m,d)=>[y,String(m+1).padStart(2,'0'),String(d).padStart(2,'0')].join('-');
  for(let m=0;m<12;m++){const op=document.createElement('option');op.value=m;op.textContent=(m+1)+'月';month.append(op);}
  for(let y=today.getFullYear()-20;y<=today.getFullYear()+20;y++){const op=document.createElement('option');op.value=y;op.textContent=y+'年';year.append(op);}
  function draw(){
    const y=cursor.getFullYear(),m=cursor.getMonth();month.value=m;year.value=y;grid.replaceChildren();
    for(const label of ['日','一','二','三','四','五','六']){const el=document.createElement('span');el.textContent=label;grid.append(el);}
    for(let i=0;i<new Date(y,m,1).getDay();i++)grid.append(document.createElement('span'));
    for(let d=1;d<=new Date(y,m+1,0).getDate();d++){
      const date=format(y,m,d),button=document.createElement('button');button.type='button';button.className='aether-calendar-day';button.textContent=d;button.setAttribute('aria-label',date);
      button.classList.toggle('in-range',!!start&&!!end&&date>=start&&date<=end);
      button.classList.toggle('endpoint',date===start||date===end);button.setAttribute('aria-pressed',String(date===start||date===end));
      button.onclick=()=>{if(!pickingEnd){start=date;end='';pickingEnd=true;}else{end=date;if(end<start)[start,end]=[end,start];pickingEnd=false;}draw();onChange({start,end});};grid.append(button);
    }
    result.textContent=(start||'选择开始日期')+' — '+(end||'选择结束日期');
  }
  function move(n){cursor=new Date(cursor.getFullYear(),cursor.getMonth()+n,1);draw();}
  for(const [label,n] of [['‹',-1],['›',1]]){const button=document.createElement('button');button.type='button';button.className='aether-btn';button.textContent=label;button.onclick=()=>move(n);if(n<0)header.append(button,year,month);else header.append(button);}
  year.onchange=month.onchange=()=>{cursor=new Date(Number(year.value),Number(month.value),1);draw();};
  container.replaceChildren(header,grid,result);draw();
  return {get value(){return {start,end};},destroy(){container.replaceChildren();}};
}
export function createTimePicker(container,{value='00:00',onChange=()=>{}}={}){
  const hour=document.createElement('select'),minute=document.createElement('select');
  for(const [el,count,label,selected] of [[hour,24,'小时',value.split(':')[0]],[minute,60,'分钟',value.split(':')[1]]]){
    el.className='aether-select';el.setAttribute('aria-label',label);
    for(let i=0;i<count;i++){const op=document.createElement('option');op.value=op.textContent=String(i).padStart(2,'0');el.append(op);}el.value=selected;
    el.addEventListener('change',()=>onChange(hour.value+':'+minute.value));
  }
  container.replaceChildren(hour,minute);return {get value(){return hour.value+':'+minute.value;},destroy(){container.replaceChildren();}};
}
export function createSegmentedControl(container,options,{value=options[0]?.value,onChange=()=>{}}={}){
  container.classList.add('aether-segment');const buttons=[];
  function select(next){value=next;buttons.forEach(([b,o])=>{b.classList.toggle('active',o.value===value);b.setAttribute('aria-pressed',String(o.value===value));});}
  container.replaceChildren();
  for(const option of options){const b=document.createElement('button');b.type='button';b.className='aether-segment-btn';b.textContent=option.label;b.addEventListener('click',()=>{select(option.value);onChange(value);});buttons.push([b,option]);container.append(b);}
  select(value);return {select,get value(){return value;},destroy(){container.replaceChildren();}};
}
export function createTaskToolbar(container,{onAction=()=>{}}={}){
  const actions=[['start','开始'],['pause','暂停'],['resume','继续'],['stop','停止']];
  let state='idle';const buttons=new Map();container.replaceChildren();
  const enabled={idle:['start'],running:['pause','stop'],paused:['resume','stop']};
  function setState(next){if(!enabled[next])return;state=next;for(const [k,b] of buttons)b.disabled=!enabled[state].includes(k);}
  for(const [k,label] of actions){const b=document.createElement('button');b.type='button';b.className='aether-btn'+(k==='start'?' primary':'');b.textContent=label;b.addEventListener('click',()=>onAction(k));buttons.set(k,b);container.append(b);}
  setState(state);return {setState,get state(){return state;},destroy(){container.replaceChildren();}};
}
