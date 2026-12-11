import { animateReorder } from '../motion/reorder.js';
import { animateRowFold, resizeConditionalContent } from '../motion/conditional.js';
import { syncScrollRatio } from '../shell/scroll-ratio.js';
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
  function render(){list.replaceChildren(...tags.map((tag,i)=>{const el=document.createElement('span');el.className='aether-tag';el.textContent=tag;const remove=document.createElement('button');remove.type='button';remove.className='aether-btn tiny';remove.textContent='×';remove.setAttribute('aria-label','移除 '+tag);remove.onclick=()=>{resizeConditionalContent(list,()=>{tags.splice(i,1);render();});onChange([...tags]);};el.append(remove);return el;}));}
  function append(){const tag=input.value.trim();if(!tag||tags.includes(tag))return;input.value='';resizeConditionalContent(list,()=>{tags.push(tag);render();});onChange([...tags]);}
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
  const isHorizontal=()=>container.classList.contains('aether-image-grid');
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
    const before=isHorizontal()?(e.clientX<r.left+r.width/2):(e.clientY<r.top+r.height/2);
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

export function createImageGrid(container,{items=[],onSelect=()=>{},onChange=()=>{},draggable=false}={}){
  container.classList.add('aether-image-grid');let values=[...items];
  function move(from,to){if(moveReorderRows(container,values,from,to))onChange([...values]);}
  function restore(next){values=[...next];container.replaceChildren(...values.map(item=>{
    const tile=document.createElement('div');tile.className='aether-image-tile';
    const b=document.createElement('button');b.type='button';b.className='aether-btn';const img=document.createElement('img');img.src=item.src;img.alt=item.alt||'';img.loading='lazy';img.draggable=false;b.append(img);b.onclick=()=>onSelect(item);
    if(!draggable)return b;tile.append(b,makeReorderHandle());return tile;
  }));}
  const cleanup=draggable?installReorderHandles(container,move):()=>{};
  restore(items);return {move,get value(){return [...values];},restore,destroy(){cleanup();container.replaceChildren();}};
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

export function createLogDock(container,source,{title='运行日志',initialVisible=true}={}){
  const panel=document.createElement('section');panel.className='aether-log-dock';const header=document.createElement('strong');header.textContent=title;const log=document.createElement('pre');log.tabIndex=0;log.setAttribute('aria-label',title);panel.append(header,log);panel.hidden=!initialVisible;container.append(panel);
  let frame=0,disposed=false,lastText=null;
  const sync=()=>{frame=0;if(disposed||panel.hidden)return;const next=Array.from(source.children).map(el=>el.textContent).join('\n')||source.textContent;if(next!==lastText){log.textContent=next;lastText=next;}syncScrollRatio(source,log);};
  const schedule=()=>{if(!frame&&!panel.hidden)frame=requestAnimationFrame(sync);};
  const observer=new MutationObserver(schedule);observer.observe(source,{childList:true,subtree:true,characterData:true});
  const fromSource=()=>{if(!panel.hidden)syncScrollRatio(source,log);};
  const fromDock=()=>{if(!panel.hidden)syncScrollRatio(log,source);};
  source.addEventListener('scroll',fromSource);log.addEventListener('scroll',fromDock);sync();
  return {element:panel,setVisible(visible){if(panel.hidden===!visible)return;panel.hidden=!visible;if(visible)schedule();else{cancelAnimationFrame(frame);frame=0;}},destroy(){disposed=true;cancelAnimationFrame(frame);observer.disconnect();source.removeEventListener('scroll',fromSource);log.removeEventListener('scroll',fromDock);panel.remove();}};
}

/** Page-scoped overlay lifecycle. No observers or animation frames survive disposal. */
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
      showDock=r.width>0&&r.height>0&&(r.top<v.top||r.bottom>v.bottom||r.left<v.left||r.right>v.right);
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

/** Controlled text field: emit committed values only, including IME composition. */
export function createCountedInput(container,{value='',maxLength=12,label='名称',placeholder='',onChange=()=>{}}={}){
  if(!Number.isInteger(maxLength)||maxLength<1)throw new RangeError('maxLength must be a positive integer');
  const input=document.createElement('input'),count=document.createElement('span');
  input.className='aether-input';input.type='text';input.placeholder=placeholder;input.setAttribute('aria-label',label);
  count.className='aether-input-count';count.id='aether-count-'+Math.random().toString(36).slice(2);input.setAttribute('aria-describedby',count.id);
  let composing=false,committed=limitText(value,maxLength);
  const show=()=>{count.textContent=Array.from(input.value).length+'/'+maxLength;};
  const restore=next=>{committed=limitText(next,maxLength);input.value=committed;show();};
  const commit=()=>{const next=limitText(input.value,maxLength);if(input.value!==next)input.value=next;show();if(next!==committed){committed=next;onChange(next);}};
  input.addEventListener('compositionstart',()=>{composing=true;});
  input.addEventListener('compositionend',()=>{composing=false;commit();});
  input.addEventListener('input',e=>{if(composing||e.isComposing){show();return;}commit();});
  container.classList.add('aether-counted-input');container.replaceChildren(input,count);restore(value);
  return {input,restore,get value(){return committed;},destroy(){container.classList.remove('aether-counted-input');container.replaceChildren();}};
}

/** Multiple text fields, always keep one editable row. */
export function createKeywordFields(container,{values=[''],label='关键词',onChange=()=>{}}={}){
  let rows=[];
  const emit=()=>onChange(rows.map(row=>row.value));
  function add(value='',notify=true){
    const row=document.createElement('div'),input=document.createElement('input'),clear=document.createElement('button');
    row.className='aether-keyword-row';input.type='text';input.className='aether-input';input.value=String(value);input.setAttribute('aria-label',label);
    clear.type='button';clear.className='aether-btn tiny';clear.textContent='×';
    const item={row,input,value:input.value,clear};let composing=false;
    const commit=()=>{if(item.value!==input.value){item.value=input.value;emit();}};
    input.oncompositionstart=()=>{composing=true;};input.oncompositionend=()=>{composing=false;commit();};input.oninput=e=>{if(!composing&&!e.isComposing)commit();};
    clear.onclick=()=>{
      if(item.removing)return;
      if(rows.length===1){input.value='';commit();input.focus();}
      else{
        item.removing=true;
        const i=rows.indexOf(item);
        rows.splice(i,1);
        refresh();emit();
        rows[Math.min(i,rows.length-1)].input.focus();
        animateRowFold(row,false,()=>row.remove());
      }
    };
    row.append(input,clear);rows.push(item);container.insertBefore(row,addButton);refresh();
    if(notify){animateRowFold(row,true);emit();}
  }
  function refresh(){for(const item of rows)item.clear.setAttribute('aria-label',rows.length===1?'清空'+label:'删除'+label);}
  const addButton=document.createElement('button');addButton.type='button';addButton.className='aether-btn';addButton.textContent='＋ 添加'+label;addButton.onclick=()=>{add();rows.at(-1).input.focus();};
  function restore(next){rows=[];container.replaceChildren(addButton);for(const value of next.length?next:[''])add(value,false);}
  container.classList.add('aether-keyword-fields');restore(values);
  return {add,restore,get value(){return rows.map(row=>row.value);},destroy(){rows=[];container.classList.remove('aether-keyword-fields');container.replaceChildren();}};
}

/**
 * Decouples <select> trigger bounce from a Top-Layer waterfall popover list,
 * matching trigger offsetWidth (unscaled) and dismissing cleanly on hover-leave.
 */
export function installDecoupledSelects(root, { scopeSelector = '.aether-console, .console' } = {}) {
  if (!root || typeof root.querySelectorAll !== 'function') return { scan() {}, destroy() {} };
  const enhanceSelect = (select) => {
    if (!select || select.dataset.aetherEnhanced || !select.closest(scopeSelector)) return;
    select.dataset.aetherEnhanced = '1';
    select.style.display = 'none';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'aether-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    const labelSpan = document.createElement('span');
    labelSpan.className = 'aether-select-label';
    const caret = document.createElement('span');
    caret.className = 'aether-select-caret';
    caret.setAttribute('aria-hidden', 'true');
    trigger.append(labelSpan, caret);
    const popover = document.createElement('div');
    popover.className = 'aether-select-popover';
    popover.setAttribute('role', 'listbox');
    popover.hidden = true;
    if (typeof popover.showPopover === 'function') popover.popover = 'manual';
    select.after(trigger, popover);

    let closeTimer = null;
    const syncLabel = () => {
      const opt = select.selectedOptions?.[0] || select.options?.[select.selectedIndex] || select.options?.[0];
      labelSpan.textContent = opt ? opt.textContent : '';
      trigger.disabled = select.disabled;
      trigger.hidden = select.hidden;
    };
    const positionPopover = () => {
      if (popover.hidden) return;
      const r = trigger.getBoundingClientRect();
      const rawWidth = trigger.offsetWidth || r.width;
      const width = Math.min(Math.round(rawWidth), window.innerWidth - 16);
      const unscaledLeft = r.left - (rawWidth - r.width) / 2;
      popover.style.boxSizing = 'border-box';
      popover.style.width = width + 'px';
      popover.style.minWidth = width + 'px';
      popover.style.maxWidth = Math.max(width, Math.min(360, window.innerWidth - 16)) + 'px';
      const h = Math.min(popover.scrollHeight + 12, 260);
      const left = Math.max(8, Math.min(Math.round(unscaledLeft), window.innerWidth - width - 8));
      let top = r.bottom + 5;
      if (top + h > window.innerHeight - 8) {
        const above = r.top - h - 5;
        top = above >= 8 ? above : Math.max(8, window.innerHeight - h - 8);
      }
      popover.style.left = left + 'px';
      popover.style.top = top + 'px';
    };
    const close = () => {
      clearTimeout(closeTimer);
      if (popover.hidden) return;
      popover.hidden = true;
      if (typeof popover.hidePopover === 'function') { try { popover.hidePopover(); } catch {} }
      trigger.setAttribute('aria-expanded', 'false');
    };
    const scheduleClose = () => { clearTimeout(closeTimer); closeTimer = setTimeout(close, 180); };
    const open = () => {
      if (trigger.disabled) return;
      clearTimeout(closeTimer);
      for (const other of root.querySelectorAll('.aether-select-popover:not([hidden])')) {
        if (other !== popover) other._aetherClose?.();
      }
      popover.replaceChildren();
      Array.from(select.options).forEach((opt) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'aether-select-option';
        item.setAttribute('role', 'option');
        item.disabled = opt.disabled;
        const selected = opt.value === select.value;
        item.setAttribute('aria-selected', String(selected));
        item.innerHTML = `<span></span><span class="aether-select-check" aria-hidden="true">${selected ? '✓' : ''}</span>`;
        item.firstElementChild.textContent = opt.textContent;
        item.onclick = () => {
          if (opt.disabled) return;
          if (select.value !== opt.value) {
            select.value = opt.value;
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
          }
          syncLabel();
          close();
        };
        popover.append(item);
      });
      popover.hidden = false;
      if (typeof popover.showPopover === 'function') { try { popover.showPopover(); } catch {} }
      trigger.setAttribute('aria-expanded', 'true');
      positionPopover();
      const active = popover.querySelector('[aria-selected="true"]');
      if (active) active.scrollIntoView({ block: 'nearest' });
    };
    popover._aetherClose = close;
    trigger.onclick = () => { if (popover.hidden) open(); else close(); };
    trigger.onpointerenter = () => clearTimeout(closeTimer);
    trigger.onpointerleave = scheduleClose;
    popover.onpointerenter = () => clearTimeout(closeTimer);
    popover.onpointerleave = scheduleClose;
    select.addEventListener('change', syncLabel);
    new MutationObserver(syncLabel).observe(select, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'hidden'] });
    syncLabel();
  };
  const scan = (node = root) => {
    node.querySelectorAll?.('select:not([data-aether-enhanced])').forEach(enhanceSelect);
  };
  scan();
  const observer = new MutationObserver(() => scan());
  observer.observe(root, { childList: true, subtree: true });
  return { scan, destroy() { observer.disconnect(); } };
}
