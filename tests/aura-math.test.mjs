import assert from 'node:assert/strict';
import {test} from 'node:test';
import {computeWindowAuraGeometry, isWindowAuraVisible} from '../src/shell/geometry.js';

test('aura geometry follows window, portrait and island radii', () => {
  const rect={left:100,top:80,width:1180,height:800};
  const large=computeWindowAuraGeometry(rect);
  assert.deepEqual(large,{left:100,top:80,width:1180,height:800,borderRadius:32,size:1448});
  assert.equal(computeWindowAuraGeometry(rect,{portrait:true}).borderRadius,24);
  assert.equal(computeWindowAuraGeometry(rect,{minimized:true}).borderRadius,27);
});

test('aura visibility requires an open, working window without handoff', () => {
  const base={documentHidden:false,open:true,closing:false,working:true,morphing:false,hidden:false};
  assert.equal(isWindowAuraVisible(base),true);
  for(const patch of [{documentHidden:true},{open:false},{closing:true},{working:false},{morphing:true},{hidden:true}]) {
    assert.equal(isWindowAuraVisible({...base,...patch}),false,JSON.stringify(patch));
  }
});
