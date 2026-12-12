import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createLayoutCycler} from '../src/shell/home-bar.js';

test('layout cycler ping-pongs small → medium → large → medium → small', () => {
  let layout='small';
  const cycler=createLayoutCycler({getLayout:()=>layout,setLayout:next=>{layout=next;}});
  const sequence=[];
  for(let i=0;i<6;i++){cycler.next();sequence.push(layout);}
  assert.deepEqual(sequence,['medium','large','medium','small','medium','large']);
});

test('layout cycler starts from a stale tier at medium', () => {
  let layout='unknown';
  const cycler=createLayoutCycler({getLayout:()=>layout,setLayout:next=>{layout=next;}});
  cycler.next();
  assert.equal(layout,'medium');
});
