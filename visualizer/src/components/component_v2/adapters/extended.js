import { histogramFlow, traversalFlow } from './flows.js'
const compare = (leftLabel,left,rightLabel,right,reason) => ({left:{label:leftLabel,value:left},right:{label:rightLabel,value:right},operator:left===right?'=':left<right?'<':'>',reason});
export const EXTENDED_ADAPTERS = {
 '56':{title:'Interval input and merged blocks',prerequisites:['intervals'],controls:['labels','motion']},
 '61':{title:'Stable nodes and link rewrites',prerequisites:['list-rotation'],controls:['labels','overlays','motion']},
 '84':{title:'Rectangle height, width and area',prerequisites:['histogram-area'],controls:['indices','labels','overlays','motion']},
 '103':{title:'FIFO queue versus zigzag output',prerequisites:['bfs'],controls:['indices','overlays','motion']},
 '1610':{title:'Angular window and coincident points',prerequisites:['angular-window'],controls:['indices','overlays','motion']},
 '1618':{title:'Font search and independent fit checks',prerequisites:['text-metrics'],controls:['indices','overlays','motion']},
};
export function adaptExtended(base,run,step,previous) {
 const id=base.problem;
 if(id==='56'){
  if(!Array.isArray(step.ordered)||!Array.isArray(step.merged))return null;
  const ordered=run.input.map(([start,end],index)=>({id:`input-${index}`,label:`Input ${index}`,start,end}));
  if(step.phase!=='init')ordered.sort((a,b)=>a.start-b.start);
  const committed=step.phase==='done'?ordered.length:Math.max(0,step.index+(['append','merge'].includes(step.phase)?1:0));
  const output=step.merged.map(([start,end],index)=>({id:`merged-${index}`,label:`Merged ${index}`,start,end,
   sources:ordered.slice(0,committed).filter(item=>item.start>=start&&item.end<=end).map(item=>item.id)}));
  const max=run.input.reduce((value,pair)=>Math.max(value,pair[1]),1);
  return {...base,kind:'intervals',ordered,output,min:0,max:max+1,
   comparison:step.compare?compare(step.compare.left.label,step.compare.left.value,step.compare.right.label,step.compare.right.value,step.compare.verdict):null,
   note:'Intervals are closed: equal endpoints touch and must merge. Source IDs refer to original input positions, including duplicate intervals.'};
 }
 if(id==='61'){
  if(!Array.isArray(step.nodes))return null;
  // The old trace re-labels final nodes as r0...; recover original IDs using the known rotation offset.
  const restored=nodeId=>nodeId?.startsWith('r')?`n${(Number(nodeId.slice(1))+Math.max(0,step.newHead))%Math.max(1,step.n)}`:nodeId;
  const pointers=(step.pointers??[]).map(p=>({...p,nodeId:restored(p.nodeId)}));
  const nodes=step.nodes.map(node=>({id:restored(node.id),label:String(node.val),tags:pointers.filter(p=>p.nodeId===restored(node.id)).map(p=>p.label),active:(step.highlightedIds??[]).includes(node.id)}));
  const links=step.nodes.filter(node=>node.nextId!=null).map(node=>({id:`next-${restored(node.id)}`,from:restored(node.id),to:restored(node.nextId),directed:true,curved:restored(node.nextId)==='n0'}));
  const previousNext=new Map((previous?.nodes??[]).map(node=>[restored(node.id),restored(node.nextId)]));
  const rewrites=previous?step.nodes.filter(node=>previousNext.has(restored(node.id))&&previousNext.get(restored(node.id))!==restored(node.nextId)).map(node=>`${restored(node.id)}.next: ${previousNext.get(restored(node.id))??'null'} → ${restored(node.nextId)??'null'}`):[];
  const active=Math.max(0,nodes.findIndex(node=>node.id===pointers.at(-1)?.nodeId));
  return {...base,kind:'list',nodes,links,active,rewrites,metrics:[['Structure',step.ring],['Effective rotation',step.effectiveK??'Not reduced']],note:'Node identity is independent of its value or display position. Links determine traversal; rows only arrange the drawing.'};
 }
 if(id==='84'){
  const rect=step.rect;
  return {...base,kind:'histogram',flow:histogramFlow(run,base.frameIndex),values:run.input,active:step.i,threshold:rect?.height,
   segments:rect?[{id:'rectangle',label:`Width ${rect.end-rect.start+1}`,start:rect.start,end:rect.end,tone:'current'}]:[],
   metrics:rect?[['Height',rect.height],['Width',rect.end-rect.start+1],['Area',step.area],['Best area',step.best]]:[['Best area',step.best]],
   note:rect?`${rect.height} × (${rect.end} − ${rect.start} + 1) = ${step.area}. The divider gives rectangle height; the segment gives its inclusive width.`:'The stack tracks bars whose rectangles may still extend to the right.'};
 }
 if(id==='103'){
  if(!Array.isArray(step.queue))return null;
  return {...base,kind:'rows',flow:traversalFlow(step),rows:[{id:'queue',label:'FIFO queue — front first',values:step.queue.map(node=>`${node.val} (#${node.id})`)},{id:'working',label:'Working row in traversal order',values:step.currentLevel??[]},...step.result.map((values,i)=>({id:`output-${i}`,label:`Saved output row ${i}`,values}))],
   note:'The queue always keeps FIFO traversal order. Only a completed output row is reversed on odd-numbered levels.',
   metrics:[['Output direction',step.leftToRight?'Left to right':'Right to left']]};
 }
 if(id==='1610'){
  if(!Array.isArray(run.input.points))return null;
  return {...base,kind:'sequence',values:(step.doubled??[]).map(angle=>`${angle.toFixed(1)}°`),active:step.right??-1,
   pointers:[{id:'left',label:'L',index:step.left},{id:'right',label:'R',index:step.right}],
   segments:step.left!=null&&step.right>=step.left?[{id:'window',label:'Current angular window',start:step.left,end:step.right,tone:'current'}]:[],
   metrics:[['At viewer (always visible)',step.same],['Current angular count',step.count],['Best angular count',step.best],['Best total',step.best+step.same]],
   note:'The second copy adds 360° so a window can cross the angular boundary. It represents the same points, not extra points. Points exactly at the viewer are counted separately. The unique coordinate-plane scene above remains primary.'};
 }
 if(id==='1618'){
  if(!Array.isArray(run.input.sizes))return null;
  return {...base,kind:'sequence',values:run.input.sizes,active:step.mid,
   pointers:[{id:'left',label:'L',index:step.lo},{id:'right',label:'R',index:step.hi},{id:'mid',label:'Candidate',index:step.mid}],
   segments:step.lo<=step.hi?[{id:'search',label:'Remaining sizes',start:step.lo,end:step.hi,tone:'current'}]:[],
   comparisons:step.total!=null?[compare('Measured text width',step.total,'Screen width',run.input.w,'Width must fit independently of height.'),compare('Font height',step.size,'Screen height',run.input.h,'Both conditions must hold; either can reject this font.')]:[],
   metrics:[['Best fitting font',step.ans>=0?run.input.sizes[step.ans]:'None yet']],note:'These are candidate font sizes. The glyph-fitting scene above shows the actual width and overflow; this view only explains the search and comparisons.'};
 }
 return null;
}
