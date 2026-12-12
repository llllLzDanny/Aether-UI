import assert from 'node:assert/strict';
import {test} from 'node:test';
import {installWindowDrag} from '../src/shell/window-drag.js';

function fakeWindow({minimized=false}={}) {
  const listeners={};
  const classes=new Set();
  const consoleEl={
    style:{left:'',top:''},
    offsetWidth:900,
    classList:{add:c=>classes.add(c),remove:c=>classes.delete(c),contains:c=>classes.has(c)},
    getBoundingClientRect:()=>({left:100,top:80,width:900,height:600})
  };
  const handleEl={addEventListener:(type,fn)=>{listeners['handle:'+type]=fn;},removeEventListener(){}};
  const document={addEventListener:(type,fn)=>{listeners['doc:'+type]=fn;},removeEventListener(){}};
  globalThis.window={innerWidth:1600,innerHeight:1000};
  globalThis.document=document;
  const moves=[], ends=[];
  installWindowDrag({consoleEl,handleEl,getState:()=>({minimized}),onMove:m=>moves.push(m),onEnd:()=>ends.push(true)});
  return {consoleEl,classes,listeners,moves,ends,handleEl,document};
}

test('drag moves within the viewport clamp and reports callbacks', () => {
  const {consoleEl,classes,listeners,moves,ends}=fakeWindow();
  listeners['handle:pointerdown']({button:0,clientX:200,clientY:100,target:{closest:()=>null},preventDefault(){}});
  assert.ok(classes.has('dragging'));
  listeners['doc:pointermove']({clientX:140,clientY:190});
  assert.equal(consoleEl.style.left,'40px');
  assert.equal(consoleEl.style.top,'170px');
  assert.deepEqual(moves.at(-1),{left:40,top:170});
  listeners['doc:pointerup']();
  assert.ok(!classes.has('dragging'));
  assert.equal(ends.length,1);
});

test('drag ignores buttons and minimized windows', () => {
  const minimized=fakeWindow({minimized:true});
  minimized.listeners['handle:pointerdown']({button:0,clientX:200,clientY:100,target:{closest:()=>null},preventDefault(){}});
  assert.ok(!minimized.classes.has('dragging'));

  const onButton=fakeWindow();
  onButton.listeners['handle:pointerdown']({button:0,clientX:200,clientY:100,target:{closest:()=>({})},preventDefault(){}});
  assert.ok(!onButton.classes.has('dragging'));
});
