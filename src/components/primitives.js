import { animateReorder } from '../motion/reorder.js';
import { animateRowFold, resizeConditionalContent } from '../motion/conditional.js';
/** Aether UI primitives. Values and callbacks belong to the application. */
export function createRadioCards(container, options, {value, onChange=()=>{}}={}) {
  const name='aether-radio-'+Math.random().toString(36).slice(2);
  const inputs=options.map(option=>{
    const label=document.createElement('label');label.className='aether-radio-card';
    const input=document.createElement('input');input.type='radio';input.name=name;input.disabled=!!option.disabled;
    const text=document.createElement('span');text.textContent=option.label;
    input.onchange=()=>{if(input.checked){value=option.value;onChange(value);}};
    label.append(input,text);return {input,label,option};
  });
  function select(next){value=next;inputs.forEach(({input,option})=>input.checked=Object.is(option.value,next));}
  container.replaceChildren(...inputs.map(x=>x.label));select(value);
  return {select,get value(){return value;},destroy(){container.replaceChildren();}};
}

export function createStepper(container,{value=0,min=0,max=Infinity,step=1,onChange=()=>{}}={}){
  const input=document.createElement('input');input.type='number';input.className='aether-input';input.min=min;if(Number.isFinite(max))input.max=max;input.step=step;input.setAttribute('aria-label','数值');
  const button=(label,delta)=>{const el=document.createElement('button');el.type='button';el.className='aether-btn';el.textContent=label;el.onclick=()=>commit(value+delta);return el;};
  function select(next){value=Math.max(min,Math.min(max,Number.isFinite(next)?next:min));input.value=String(value);}
  function commit(next){select(next);onChange(value);}
  input.onchange=()=>commit(input.valueAsNumber);container.classList.add('aether-stepper');container.replaceChildren(button('−',-step),input,button('+',step));select(value);
  return {select,get value(){return value;},destroy(){container.replaceChildren();}};
}

export function createTagEditor(container,{values=[],onChange=()=>{}}={}){
  let tags=[...values];const input=document.createElement('input');input.className='aether-input';input.placeholder='添加标签';
  const add=document.createElement('button');add.type='button';add.className='aether-btn';add.textContent='添加';
  const list=document.createElement('div');list.className='aether-tag-editor';
  function render(){list.replaceChildren(...tags.map((tag)=>{const el=document.createElement('span');el.className='aether-tag';el.textContent=tag;const remove=document.createElement('button');remove.type='button';remove.className='aether-btn tiny';remove.textContent='×';remove.setAttribute('aria-label','移除 '+tag);remove.onclick=()=>{if(el.dataset.removing==='1')return;el.dataset.removing='1';const finish=()=>{const idx=Array.from(list.children).indexOf(el);if(idx<0)return;resizeConditionalContent(list,()=>{tags.splice(idx,1);render();});onChange([...tags]);};animateRowFold(el,false,finish);};el.append(remove);return el;}));}
  function append(){const tag=input.value.trim();if(!tag||tags.includes(tag))return;input.value='';resizeConditionalContent(list,()=>{tags.push(tag);render();});const added=list.lastElementChild;if(added)animateRowFold(added,true);onChange([...tags]);}
  input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();append();}};add.onclick=append;container.replaceChildren(list,input,add);render();
  return {get value(){return [...tags];},restore(next){tags=[...next];render();},destroy(){container.replaceChildren();}};
}

export function createSearchBox(container,{value='',placeholder='搜索',onChange=()=>{}}={}){
  const input=document.createElement('input');input.type='search';input.className='aether-input';input.placeholder=placeholder;input.setAttribute('aria-label',placeholder);input.value=value;
  const clear=document.createElement('button');clear.type='button';clear.className='aether-btn';clear.textContent='清空';input.oninput=()=>onChange(input.value);clear.onclick=()=>{input.value='';onChange('');input.focus();};
  container.classList.add('aether-search-box');container.replaceChildren(input,clear);return {get value(){return input.value;},restore(next){input.value=next;},destroy(){container.replaceChildren();}};
}

/** Shared pointer and keyboard reorder behavior; drag anywhere except interactive controls, commit on release. */
const REORDER_INTERACTIVE_SELECTOR = 'input, textarea, select, button:not(:disabled):not([data-aether-drag-handle]), a[href], [contenteditable="true"], [contenteditable=""]';
function installReorderHandles(container,move){
  const abort=new AbortController(),signal=abort.signal;
  let drag=null;
  const children=()=>[...container.children];
  const clearIndicator=()=>{
    if(!drag?.target)return;
    drag.target.classList.remove('aether-sort-target','aether-sort-before','aether-sort-after');
  };
  const clear=()=>{if(!drag)return;drag.row.classList.remove('aether-sort-dragging');clearIndicator();drag=null;};
  const targetAt=(x,y)=>{
    let nearest=null,distance=Infinity;
    for(const row of children()){
      const r=row.getBoundingClientRect();
      if(x<r.left||x>r.right||y<r.top||y>r.bottom)continue;
      const d=Math.hypot(x-(r.left+r.right)/2,y-(r.top+r.bottom)/2);
      if(d<distance){nearest=row;distance=d;}
    }
    return nearest;
  };
  container.addEventListener('pointerdown',e=>{
    if(e.button!==0||drag)return;
    const row=children().find(node=>node.contains(e.target));if(!row)return;
    const interactive=e.target.closest?.(REORDER_INTERACTIVE_SELECTOR);
    if(interactive&&row.contains(interactive))return;
    const captureTarget=e.target.closest?.('[data-aether-drag-handle]')||row;
    drag={row,captureTarget,id:e.pointerId,x:e.clientX,y:e.clientY,target:null,before:true,moved:false};
    captureTarget.setPointerCapture?.(e.pointerId);
  },{signal});
  container.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;
    drag.moved=true;drag.row.classList.add('aether-sort-dragging');
    const target=targetAt(e.clientX,e.clientY);
    if(!target||target===drag.row){clearIndicator();drag.target=null;return;}
    const r=target.getBoundingClientRect();
    const before=e.clientY<r.top+r.height/2;
    if(target!==drag.target||before!==drag.before){
      clearIndicator();
      drag.target=target;drag.before=before;
      target.classList.add('aether-sort-target',before?'aether-sort-before':'aether-sort-after');
    }
  },{signal});
  container.addEventListener('pointerup',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const rows=children(),from=rows.indexOf(drag.row),targetIdx=rows.indexOf(drag.target),before=drag.before,moved=drag.moved;
    clear();
    if(moved&&from>=0&&targetIdx>=0&&from!==targetIdx){
      let to=before?targetIdx:targetIdx+1;
      if(from<to)to--;
      if(from!==to)move(from,to);
    }
  },{signal});
  for(const type of ['pointercancel','lostpointercapture'])container.addEventListener(type,clear,{signal});
  container.addEventListener('keydown',e=>{
    const handle=e.target.closest?.('[data-aether-drag-handle]');if(!handle)return;
    const delta={ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1}[e.key];if(!delta)return;
    const rows=children(),from=rows.findIndex(node=>node.contains(handle));if(from<0)return;
    e.preventDefault();move(from,from+delta);handle.focus();
  },{signal});
  return ()=>{clear();abort.abort();};
}
function makeReorderHandle(){
  const handle=document.createElement('button');handle.type='button';handle.className='aether-btn tiny aether-sort-handle';handle.dataset.aetherDragHandle='';handle.textContent='⋮⋮';handle.setAttribute('aria-label','拖动排序，或使用方向键');return handle;
}
function moveReorderRows(container,values,from,to,after=()=>{}){
  if(!Number.isInteger(from)||!Number.isInteger(to)||from===to||from<0||to<0||from>=values.length||to>=values.length)return false;
  const [item]=values.splice(from,1);values.splice(to,0,item);
  animateReorder(container,()=>{
    const rows=[...container.children],row=rows[from];
    if(from<to)rows[to].after(row);else rows[to].before(row);
    after();
  });
  return true;
}
export function createSortableList(container,{items=[],render=(el,item)=>{el.textContent=String(item);},onChange=()=>{},draggable=true}={}){
  container.classList.add('aether-sortable-list');
  let values=[...items];
  const refresh=()=>[...container.children].forEach((node,index)=>node.querySelectorAll('button[data-aether-sort]').forEach(b=>{const d=Number(b.dataset.aetherSort);b.disabled=index+d<0||index+d>=values.length;b.onclick=()=>move(index,index+d);}));
  function move(from,to){if(moveReorderRows(container,values,from,to,refresh))onChange([...values]);}
  function paint(){container.replaceChildren(...values.map((item)=>{const row=document.createElement('div');row.className='aether-row';const body=document.createElement('div');body.style.flex='1';render(body,item);if(draggable)row.append(makeReorderHandle());row.append(body);for(const d of [-1,1]){const b=document.createElement('button');b.type='button';b.className='aether-btn tiny';b.textContent=d<0?'↑':'↓';b.dataset.aetherSort=String(d);b.setAttribute('aria-label',d<0?'上移':'下移');row.append(b);}return row;}));refresh();}
  const cleanup=draggable?installReorderHandles(container,move):()=>{};
  paint();return {move,get value(){return [...values];},restore(next){values=[...next];paint();},destroy(){cleanup();container.replaceChildren();}};
}

export function createFloatingActions(container,{actions=[],onAction=()=>{}}={}){
  const panel=document.createElement('div');panel.className='aether-floating-actions';
  const handle=document.createElement('button');handle.type='button';handle.className='aether-btn tiny aether-float-handle';handle.textContent='⋮⋮';handle.setAttribute('aria-label','移动操作区（方向键或拖动）');
  const buttons=new Map();const abort=new AbortController(),signal=abort.signal;
  panel.append(handle);container.append(panel);
  for(const action of actions){const b=document.createElement('button');b.type='button';b.className='aether-btn '+(action.variant||'');b.textContent=action.label;b.onclick=()=>onAction(action.id);buttons.set(action.id,b);panel.append(b);}
  function position(x,y){panel.style.right='auto';panel.style.bottom='auto';panel.style.left=Math.max(0,Math.min(x,container.clientWidth-panel.offsetWidth))+'px';panel.style.top=Math.max(0,Math.min(y,container.clientHeight-panel.offsetHeight))+'px';}
  let drag;
  handle.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={x:e.clientX,y:e.clientY,left:panel.offsetLeft,top:panel.offsetTop};handle.setPointerCapture(e.pointerId);},{signal});
  handle.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>=5||drag.moved){drag.moved=true;position(drag.left+dx,drag.top+dy);}},{signal});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])handle.addEventListener(type,()=>drag=null,{signal});
  handle.addEventListener('keydown',e=>{const d={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];if(d){e.preventDefault();position(panel.offsetLeft+d[0],panel.offsetTop+d[1]);}},{signal});
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(()=>{if(panel.style.left)position(panel.offsetLeft,panel.offsetTop);}):null;observer?.observe(container);
  return {element:panel,setState(id,{hidden=false,disabled=false}={}){const b=buttons.get(id);if(b){if(b.hidden!==hidden)b.hidden=hidden;if(b.disabled!==disabled)b.disabled=disabled;}},setVisible(visible){if(panel.hidden===!visible)return;panel.hidden=!visible;if(visible&&panel.style.left)position(panel.offsetLeft,panel.offsetTop);},destroy(){abort.abort();observer?.disconnect();panel.remove();}};
}

export { createLogDock } from '../shell/log-dock.js';
export function createPageOverlays(container,viewport,{source=null,actions=[],onAction=()=>{},getState=()=>({}),title}={}){
  const dock=source?createLogDock(container,source,{title,initialVisible:false}):null;
  const controls=actions.length?createFloatingActions(container,{actions,onAction}):null;
  if(dock)dock.element.classList.add('aether-auto-dock');
  if(controls)controls.setVisible(false);
  let frame=0,disposed=false;
  const refresh=()=>{
    frame=0;if(disposed)return;
    const {visible=true,running=false,paused=false}=getState();
    const enabled=visible&&!document.hidden;
    let showDock=false;
    if(enabled&&running&&source?.isConnected&&!source.hidden){
      const r=source.getBoundingClientRect(),v=viewport.getBoundingClientRect();
      showDock=r.width>0&&r.height>0&&(r.bottom>v.bottom+24||r.top<v.top-24);
    }
    dock?.setVisible(showDock);
    if(controls){
      controls.setVisible(enabled&&(showDock||running||paused||viewport.scrollTop>160));
      for(const action of actions){
        controls.setState(action.id,{hidden:action.when==='running'?!running:action.when==='paused'?!paused:false,disabled:!!action.disabled});
      }
    }
  };
  const schedule=()=>{if(!disposed&&!frame)frame=requestAnimationFrame(refresh);};
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;
  observer?.observe(viewport);if(source){observer?.observe(source);if(source.closest('.aether-page-stage'))observer?.observe(source.closest('.aether-page-stage'));}
  viewport.addEventListener('scroll',schedule,{passive:true});
  const visibility=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;dock?.setVisible(false);controls?.setVisible(false);}else schedule();};
  document.addEventListener('visibilitychange',visibility);
  schedule();
  return {refresh:schedule,dock,controls,destroy(){disposed=true;cancelAnimationFrame(frame);observer?.disconnect();viewport.removeEventListener('scroll',schedule);document.removeEventListener('visibilitychange',visibility);dock?.destroy();controls?.destroy();}};
}

/** Count Unicode code points, never truncate a surrogate pair. */
export function limitText(value,maxLength){
  return Array.from(String(value??'')).slice(0,maxLength).join('');
}

/**
 * Decouples <select> trigger bounce from a Top-Layer waterfall popover list,
 * matching trigger offsetWidth (unscaled) and dismissing cleanly on hover-leave.
 */
export { installDecoupledSelects } from '../shell/decoupled-selects.js';
