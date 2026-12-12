import assert from 'node:assert/strict';
import {test} from 'node:test';
import {resolveResizeLayout, computeResizeMaxWidth, computeResizeMaxHeight} from '../src/shell/geometry.js';

test('layout hysteresis only crosses one tier at a time', () => {
  assert.equal(resolveResizeLayout('large', 900), 'medium');
  assert.equal(resolveResizeLayout('large', 1100), 'large');
  assert.equal(resolveResizeLayout('medium', 500), 'small');
  assert.equal(resolveResizeLayout('small', 700), 'medium');
  assert.equal(resolveResizeLayout('medium', 1100), 'large');
  assert.equal(resolveResizeLayout('small', 400), 'small');
});

test('max width anchors the opposite edge or the centre', () => {
  assert.equal(computeResizeMaxWidth({centered:false,edgeLeft:false,bounds:{left:100,right:900,viewportWidth:1600}}), 1492);
  assert.equal(computeResizeMaxWidth({centered:false,edgeLeft:true,bounds:{left:100,right:900,viewportWidth:1600}}), 892);
  assert.equal(computeResizeMaxWidth({centered:true,edgeLeft:true,bounds:{left:100,right:900,centerX:500,viewportWidth:1600}}), 984);
});

test('max height anchors the top or bottom edge', () => {
  assert.equal(computeResizeMaxHeight({edgeTop:false,top:100,bottom:700,viewportHeight:1000}), 892);
  assert.equal(computeResizeMaxHeight({edgeTop:true,top:100,bottom:700,viewportHeight:1000}), 692);
});
