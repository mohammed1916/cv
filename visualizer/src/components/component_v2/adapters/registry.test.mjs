import test from 'node:test';
import assert from 'node:assert/strict';
import {adaptFrame,ADAPTERS,resolveAdapterId} from './registry.js';
import {buildTrace as maxSum} from '../../../problems/Problem53/algorithm.js';
import {buildTrace as jump} from '../../../problems/Problem55/algorithm.js';
import {buildTrace as sqrt} from '../../../problems/Problem69/algorithm.js';
import {buildTrace as servers,buildAlternativeTrace} from '../../../problems/Problem1606/algorithm.js';
import {buildTrace as threshold} from '../../../problems/Problem1608/algorithm.js';
import {buildTrace as rank} from '../../../problems/Problem1615/algorithm.js';
const fixtures={53:maxSum([-2,1,-3,4,-1,2,1,-5,4]),55:jump([3,2,1,0,4]),69:sqrt(2147483647),1606:servers({k:2,arrival:[1,2,3,8],load:[10,5,1,1]}),1608:threshold([3,5]),1615:rank({n:3,roads:[[0,1],[1,2]]})};

test('every supported trace maps on forward/backward seeks without mutation',()=>{
 for(const [id,run] of Object.entries(fixtures)) {
  const before=JSON.stringify(run);
  const forward=run.frames.map((step,i)=>adaptFrame(id,run,step,i));
  assert.ok(forward.every(Boolean),id);
  for(let i=run.frames.length-1;i>=0;i--) assert.deepEqual(adaptFrame(id,run,run.frames[i],i),forward[i]);
  assert.equal(JSON.stringify(run),before);
 }
});
test('running segments sum to the displayed running sum at every phase',()=>{
 const runs=[fixtures[53],maxSum([-8,-2,-5]),maxSum([0]),maxSum([4,-4,4])];
 for(const run of runs) for(const step of run.frames){
  const model=adaptFrame('53',run,step);const range=model.segments.find(s=>s.id==='running');
  const sum=range?run.input.slice(range.start,range.end+1).reduce((a,b)=>a+b,0):0;
  assert.equal(sum,step.current,step.phase);
  const best=model.segments.find(s=>s.id==='best');assert.equal(run.input.slice(best.start,best.end+1).reduce((a,b)=>a+b,0),step.best);
 }
});
test('best-update comparisons use the value before the update',()=>{
 const run=fixtures[53];const i=run.frames.findIndex(s=>s.phase==='update_max'&&s.decision==='improved');
 const model=adaptFrame('53',run,run.frames[i],i);
 assert.equal(model.comparison.right.value,run.frames[i-1].best);
 assert.equal(model.comparison.operator,'>');
 assert.ok(model.comparison.left.value>model.comparison.right.value);
});
test('reach beyond array is explained without inventing extra cells',()=>{
 const run=jump([20,0]);const step=run.frames.find(s=>s.phase==='update');const model=adaptFrame(55,run,step);
 assert.equal(model.segments[0].end,1);assert.equal(model.metrics[0][1],20);assert.match(model.note,/beyond/);
});
test('square-root trivial and empty interval frames remain valid',()=>{
 for(const x of [0,1,2,3,4,8]) {const run=sqrt(x);for(const step of run.frames){const model=adaptFrame(69,run,step);assert.ok(model.max>model.min);if(step.left>step.right&&step.left!=null)assert.match(model.note,/empty/);}}
});
test('threshold distinguishes not-yet-counted from a count of zero',()=>{
 const run=threshold([0]);const candidate=run.frames.find(s=>s.phase==='candidate');assert.equal(adaptFrame(1608,run,candidate).comparison,null);
 const zero=run.frames.find(s=>s.phase==='count'&&s.snapshot.count===0);assert.equal(adaptFrame(1608,run,zero).comparison.left.value,0);
});
test('graph degrees match the counted prefix and shared road subtraction',()=>{
 const run=fixtures[1615];for(const step of run.frames){const model=adaptFrame(1615,run,step);const counted=model.edges.filter(e=>!e.dashed);assert.equal(counted.length*2,model.nodes.reduce((s,n)=>s+n.degree,0));}
 const direct=run.frames.find(s=>s.phase==='direct');assert.match(adaptFrame(1615,run,direct).note,/− 1 shared road/);
});
test('server adapter covers assignment, drops, release and both strategies',()=>{
 for(const run of [fixtures[1606],buildAlternativeTrace({k:2,arrival:[1,2,3,8],load:[10,5,1,1]})]){
  for(const step of run.frames){const model=adaptFrame(1606,run,step);assert.ok(model);if(step.phase==='drop'){assert.equal(model.transfer.to,'Dropped');assert.ok(model.servers.every(s=>s.busy));}if(step.phase==='assign')assert.equal(model.transfer.to,`Server S${step.server}`);if(step.phase==='free-insert')assert.equal(model.servers[step.released].busy,false);}
 }
});
test('unsupported, stale and foreign frames do not borrow a renderer',()=>{
 assert.equal(adaptFrame('9999',fixtures[53],fixtures[53].frames[0]),null);
 assert.equal(adaptFrame('53',fixtures[53],{...fixtures[53].frames[0]},0),null);
 assert.equal(resolveAdapterId({number:1615}),'1615');
 assert.equal(resolveAdapterId({url:'https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests/'}),'1606');
 assert.equal(resolveAdapterId({number:42}),null);assert.equal(Object.keys(ADAPTERS).length,12);
});

import {buildTrace as merge} from '../../../problems/Problem56/algorithm.js';
import {buildTrace as rotate} from '../../../problems/Problem61/algorithm.js';
import {buildTrace as histogram} from '../../../problems/Problem84/algorithm.js';
import {buildTrace as zigzag} from '../../../problems/Problem103/algorithm.js';
import {buildTrace as angles} from '../../../problems/Problem1610/algorithm.js';
import {buildTrace as fontFit} from '../../../problems/Problem1618/algorithm.js';
const extended={56:merge([[1,4],[4,5],[1,4],[9,10]]),61:rotate({list:[1,1,2,1],k:2}),84:histogram([2,1,5,6,2,3]),103:zigzag([3,9,20,null,null,15,7]),1610:angles({points:[[0,0],[1,0],[1,-1]],angle:90,location:[0,0]}),1618:fontFit({text:'hello',sizes:[2,4,8,16],w:40,h:10})};
test('extended adapters map every frame deterministically in reverse order',()=>{
 for(const [id,run] of Object.entries(extended)){const before=JSON.stringify(run);const models=run.frames.map((step,i)=>adaptFrame(id,run,step,i));assert.ok(models.every(Boolean),id);for(let i=run.frames.length-1;i>=0;i--)assert.deepEqual(adaptFrame(id,run,run.frames[i],i),models[i]);assert.equal(JSON.stringify(run),before);}
});
test('interval provenance preserves duplicate original IDs and touching endpoints',()=>{
 const run=extended[56];const model=adaptFrame(56,run,run.frames.at(-1));
 assert.deepEqual(model.output[0].sources,['input-0','input-2','input-1']);assert.equal(model.output[0].end,5);
 assert.equal(new Set(model.ordered.map(item=>item.id)).size,run.input.length);
});
test('rotation keeps original node identities and explains the cycle cut',()=>{
 for(const input of [{list:[1,1,2,1],k:2},{list:[1,1,1],k:0},{list:[],k:3},{list:[9],k:3}]){
  const run=rotate(input);const last=adaptFrame(61,run,run.frames.at(-1));
  assert.deepEqual(new Set(last.nodes.map(node=>node.id)),new Set(input.list.map((_,i)=>`n${i}`)));
  assert.deepEqual(last.nodes.map(node=>Number(node.label)),run.result);
  if(input.list.length>1){const frame=run.frames.find(step=>step.ring==='cut');const model=adaptFrame(61,run,frame);assert.equal(model.links.length,input.list.length-1);assert.ok(model.rewrites.some(text=>text.endsWith('→ null')));assert.equal(last.rewrites.length,0);}
 }
});
test('histogram rectangle width times height matches the traced area',()=>{
 const run=extended[84];for(const step of run.frames){const model=adaptFrame(84,run,step);if(step.rect){const metrics=Object.fromEntries(model.metrics);assert.equal(metrics.Height*metrics.Width,metrics.Area);assert.equal(model.segments[0].end-model.segments[0].start+1,metrics.Width);}}
});
test('zigzag presentation leaves queue order untouched on reverse frames',()=>{
 const run=extended[103];for(const step of run.frames.filter(frame=>frame.phase==='reverse')){const model=adaptFrame(103,run,step);assert.deepEqual(model.rows[0].values,step.queue.map(node=>`${node.val} (#${node.id})`));assert.deepEqual(model.rows[1].values,step.currentLevel);}
});
test('angular totals include coincident points once and do not exceed input count',()=>{
 for(const input of [{points:[[0,0],[1,0],[1,-1]],angle:90,location:[0,0]},{points:[[1,1],[1,1]],angle:360,location:[1,1]},{points:[[1,0],[0,1]],angle:360,location:[0,0]}]){
 const run=angles(input);for(const step of run.frames){const model=adaptFrame(1610,run,step);assert.ok(Object.fromEntries(model.metrics)['Best total']<=input.points.length);}assert.equal(Object.fromEntries(adaptFrame(1610,run,run.frames.at(-1)).metrics)['Best total'],run.result);}
});
test('font fitting presents both width and height constraints independently',()=>{
 const run=extended[1618];for(const step of run.frames.filter(frame=>frame.total!=null)){const model=adaptFrame(1618,run,step);assert.equal(model.comparisons.length,2);assert.equal(model.comparisons[0].left.value,step.total);assert.equal(model.comparisons[1].left.value,step.size);if(step.verdict==='fit'){assert.ok(step.total<=run.input.w);assert.ok(step.size<=run.input.h);}}
});

import {validateFlow,motionPolicy} from '../motion.js';
test('moving entities retain unique identities through stack, queue and server transitions',()=>{
 for(const [id,run] of [['84',extended[84]],['103',extended[103]],['1606',fixtures[1606]]]){
  for(const step of run.frames){const model=adaptFrame(id,run,step);assert.equal(validateFlow(model.flow),null,`${id} ${step.phase}`);}
 }
 const run=extended[84];const index=run.frames.findIndex(step=>step.phase==='push');
 const before=adaptFrame(84,run,run.frames[index-1]).flow;const after=adaptFrame(84,run,run.frames[index]).flow;
 assert.equal(before[0].items[0].id,after[1].items.at(-1).id);
 const pop=run.frames.findIndex(step=>step.phase==='pop');const popped=adaptFrame(84,run,run.frames[pop]).flow[2].items[0];
 assert.ok(adaptFrame(84,run,run.frames[pop-1]).flow[1].items.some(item=>item.id===popped.id));
});
test('motion policy is immediate when disabled or reduced motion is requested',()=>{
 assert.equal(motionPolicy(false,false).transition.duration,0);assert.equal(motionPolicy(true,true).enabled,false);assert.equal(motionPolicy(true,false).transition.type,'spring');
 assert.match(validateFlow([{id:'a',items:[{id:'same'}]},{id:'b',items:[{id:'same'}]}]),/unique ID/);
});

test('request movement conserves every request across scheduling and drops',()=>{
 for(const run of [fixtures[1606],buildAlternativeTrace({k:2,arrival:[1,2,3,8],load:[10,5,1,1]})]){
  for(const step of run.frames){const flow=adaptFrame(1606,run,step).requestFlow;assert.equal(validateFlow(flow),null);assert.equal(flow.flatMap(group=>group.items).length,run.input.arrival.length);if(step.phase==='assign')assert.ok(flow.find(group=>group.id===`server-${step.server}`).items.some(item=>item.id===`request-${step.request}`));if(step.phase==='drop')assert.ok(flow.find(group=>group.id==='dropped').items.some(item=>item.id===`request-${step.request}`));}
 }
});
