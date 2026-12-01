import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSettings, pageWindow, positionPercent, visualContext } from './model.js';
test('invalid persisted preferences cannot break rendering', () => {
  assert.equal(normalizeSettings({indices:'sideways', motion:'false', unknown:true}).indices, 'below');
  assert.equal(normalizeSettings({motion:false}).motion, false);
});
test('large input is bounded and active navigation reaches the final value', () => {
  assert.deepEqual(pageWindow(10001,10000), {page:312,last:312,start:9984,end:10001,count:10001});
  assert.equal(pageWindow(10001,0,100000).page,312);
  assert.equal(pageWindow(0).end,0);
  assert.equal(pageWindow(1000,0,0,10000).end,64);
  assert.equal(pageWindow(10,100).start,0);
});
test('pointer projection handles closed domains and offscreen values', () => {
  assert.equal(positionPercent(5,0,10),50);
  assert.equal(positionPercent(-1,0,10),0);
  assert.equal(positionPercent(11,0,10),100);
  assert.equal(positionPercent(0,0,0),0);
});
test('host context preserves semantics and explicitly reports truncation', () => {
  const context=visualContext({problem:53,goal:{summary:'Find largest contiguous sum'},entities:Array.from({length:80},(_,id)=>({id}))});
  assert.equal(context.version,2);assert.equal(context.entities.length,64);assert.equal(context.omittedEntities,16);
  assert.equal(JSON.parse(JSON.stringify(context)).goal,'Find largest contiguous sum');
});
import {heapLayout,listLayout} from './layouts.js';
test('heap layout preserves repeated values as distinct entities and correct parents',()=>{
 const items=Array.from({length:7},(_,i)=>({id:`n${i}`,label:1}));
 const layout=heapLayout(items);
 assert.deepEqual(layout.edges.map(e=>[e.from,e.to]),[['n0','n1'],['n0','n2'],['n1','n3'],['n1','n4'],['n2','n5'],['n2','n6']]);
 assert.equal(new Set(layout.nodes.map(n=>`${n.x},${n.y}`)).size,7);
 assert.equal(heapLayout(Array(64).fill({})),null);
 assert.deepEqual(items[0],{id:'n0',label:1});
});
test('list layout preserves explicitly supplied cycles and detached nodes',()=>{
 const links=[{id:'cycle',from:'a',to:'a',directed:true}];
 const result=listLayout([{id:'a'},{id:'detached'}],links);
 assert.deepEqual(result.edges,links);assert.equal(result.nodes.length,2);
 assert.equal(listLayout(Array(33).fill({}),[]),null);
});
test('null persisted JSON is safe',()=>assert.equal(normalizeSettings(null).indices,'below'));
import {LEARNING_TOPICS} from '../../data/learningTaxonomy.js';
test('every prerequisite root has a finite nonoverlapping map position',()=>{
 assert.ok(LEARNING_TOPICS.every(topic=>Number.isInteger(topic.column)&&Number.isInteger(topic.row)));
 assert.equal(new Set(LEARNING_TOPICS.map(topic=>`${topic.column},${topic.row}`)).size,LEARNING_TOPICS.length);
});
