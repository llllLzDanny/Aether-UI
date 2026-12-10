import test from 'node:test';
import assert from 'node:assert/strict';
import {createAutoSaveManager} from '../src/index.js';
test('coalesced latest preset, lifecycle flush and no idle writes',async()=>{
 const win=new EventTarget(),doc=new EventTarget(),manager=createAutoSaveManager({windowTarget:win,documentTarget:doc});
 let state={name:'三人'},stored,writes=0;
 const writer=manager.create({read:()=>state,write:v=>{stored=v;writes++;},readBack:()=>stored});
 writer.save();state.name='四人';writer.save();assert.equal(writes,0);
 win.dispatchEvent(new Event('pagehide'));assert.equal(stored.name,'四人');assert.equal(writes,1);
 manager.flushPending();assert.equal(writes,1);
 await writer.verify();assert.equal(writer.dirty,false);manager.destroy();
});
test('failed readback retains dirty preset, blocks verification and can retry',async()=>{
 let stored={name:'旧'},drop=true;const manager=createAutoSaveManager();
 const writer=manager.create({read:()=>({name:'新'}),write:v=>{if(!drop)stored=v;},readBack:()=>stored});
 writer.save();await assert.rejects(writer.verify(),/mismatch/);assert.equal(writer.dirty,true);
 drop=false;await writer.verify();assert.equal(stored.name,'新');assert.equal(writer.dirty,false);manager.destroy();
});
test('async writes serialize latest snapshot and verify after completion',async()=>{
 let state={name:'A'},stored;const releases=[];const manager=createAutoSaveManager();
 const writer=manager.create({read:()=>state,write:v=>new Promise(resolve=>releases.push(()=>{stored=v;resolve();})),readBack:()=>stored});
 writer.save();const first=writer.flush();state.name='B';writer.save();const verified=writer.verify();
 releases.shift()();await first;assert.equal(releases.length,1);releases.shift()();await verified;assert.equal(stored.name,'B');assert.equal(writer.dirty,false);manager.destroy();
});
