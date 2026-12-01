import { serverFlow, requestFlow } from './flows.js'
import { EXTENDED_ADAPTERS, adaptExtended } from './extended.js'
// Explicit contracts, never heuristic matching of snapshot fields or variable names.
export const ADAPTERS = Object.freeze({
  ...EXTENDED_ADAPTERS,
  '53': { title: 'Running and best segments', prerequisites: ['indexing', 'running-best'], controls: ['indices', 'overlays', 'motion'] },
  '55': { title: 'Reachable frontier', prerequisites: ['indexing', 'greedy-reach'], controls: ['indices', 'overlays', 'motion'] },
  '69': { title: 'Search bounds and square comparison', prerequisites: ['binary-search', 'comparison-invariants'], controls: ['overlays', 'motion'] },
  '1606': { title: 'Request assignment in plain steps', prerequisites: ['circular-assignment', 'event-simulation'], controls: ['indices', 'overlays', 'motion'] },
  '1608': { title: 'Threshold and matching count', prerequisites: ['threshold-count'], controls: ['indices', 'labels', 'overlays', 'motion'] },
  '1615': { title: 'City degrees and shared roads', prerequisites: ['degree-counting'], controls: ['labels', 'degrees', 'motion'] },
});
const comparison = (leftLabel, left, rightLabel, right, reason) => ({
  left: { label: leftLabel, value: left }, right: { label: rightLabel, value: right },
  operator: left === right ? '=' : left < right ? '<' : '>', reason,
});
const pointer = (id, label, index) => ({id,label,index});

export function adaptFrame(problem, run, step, frameIndex = run?.frames?.indexOf(step)) {
  const id = String(problem);
  if (!ADAPTERS[id] || !run || !step || !Number.isInteger(frameIndex) || run.frames?.[frameIndex] !== step) return null;
  const previous = run.frames[frameIndex - 1];
  const base = { version: 2, problem: id, frameIndex, phase: step.phase, message: step.message, ...ADAPTERS[id] };
  if (EXTENDED_ADAPTERS[id]) return adaptExtended(base,run,step,previous);
  if (id === '53') {
    if (!Array.isArray(run.input) || !Array.isArray(step.bestRange)) return null;
    const added = ['add', 'update_max', 'done'].includes(step.phase);
    const end = step.phase === 'done' ? run.input.length - 1 : step.index - (added ? 0 : 1);
    const segments = [{id:'best',label:`Best sum ${step.best}`,start:step.bestRange[0],end:step.bestRange[1],tone:'best'}];
    if (step.phase !== 'init' && step.segmentStart <= end) segments.push({id:'running',label:`Running sum ${step.current}`,start:step.segmentStart,end,tone:'current'});
    return {...base,kind:'sequence',values:run.input,active:step.index,segments,pointers:step.index >= 0 ? [pointer('current','Current',step.index)] : [],
      comparison: step.phase === 'update_max' && previous ? comparison('Running sum',step.current,'Previous best',previous.best,step.message)
        : step.phase === 'check_cur' ? comparison('Running sum',step.current,'Zero',0,step.why) : null,
      metrics:[['Running sum',step.current],['Best sum',step.best]],
      note: !added && step.index >= 0 ? 'The current value has not been added yet. The running segment shows only values already included in the sum.' : null};
  }
  if (id === '55') {
    if (!Array.isArray(run.input) || !Number.isFinite(step.maxReach)) return null;
    return {...base,kind:'sequence',values:run.input,active:step.i,
      segments:[{id:'reach',label:`Reachable through ${step.maxReach}`,start:0,end:Math.min(run.input.length-1,step.maxReach),tone:'current'}],
      pointers:[pointer('current','Current',step.i),pointer('reach','Farthest reachable',step.maxReach)],
      comparison:step.phase === 'update' ? comparison('Candidate reach',step.candidate,'Previous reach',step.previousReach,step.why)
        : ['check','stuck'].includes(step.phase) ? comparison('Current index',step.i,'Farthest reachable',step.maxReach,step.why) : null,
      metrics:[['Farthest reachable',step.maxReach]], note:step.maxReach >= run.input.length ? `Reach ${step.maxReach} extends beyond the last array index ${run.input.length-1}; no extra array cells are invented.` : null};
  }
  if (id === '69') {
    if (!Number.isFinite(run.input)) return null;
    const values=[step.left,step.right,step.mid].filter(Number.isFinite);
    const low=values.length ? Math.min(...values) : 0, high=values.length ? Math.max(...values) : Math.max(1,run.input);
    return {...base,kind:'bounds',min:Math.max(0,low-1),max:Math.max(low+2,high+1),
      pointers:[{id:'left',label:'Left',value:step.left},{id:'right',label:'Right',value:step.right},{id:'mid',label:'Midpoint',value:step.mid}],
      comparison:step.square != null ? comparison('Midpoint squared',step.square,'Input x',run.input,step.why) : null,
      note:step.left != null && step.left > step.right ? 'The search interval is empty: left has passed right.' : null,
      metrics:step.done ? [['Answer',step.result]] : []};
  }
  if (id === '1608') {
    const state=step.snapshot;
    if (!Array.isArray(run.input) || !state) return null;
    return {...base,kind:'histogram',values:run.input,threshold:state.x,
      comparison:state.count != null ? comparison('Count of values ≥ x',state.count,'Candidate x',state.x,step.message) : null,
      metrics:[['Candidate x',state.x ?? 'Not chosen'],['Count',state.count ?? 'Not counted']],
      note:'First compare each bar with x. Then compare the number of qualifying bars with x. These are two different comparisons.'};
  }
  if (id === '1615') {
    const state=step.snapshot;
    if (!state || !Array.isArray(state.degree) || !Array.isArray(run.input.roads)) return null;
    const counted=state.degree.reduce((a,b)=>a+b,0)/2;
    const nodes=state.degree.map((degree,i)=>({id:`city-${i}`,label:String(i),degree,x:300+160*Math.cos(i*2*Math.PI/state.n),y:200+150*Math.sin(i*2*Math.PI/state.n)}));
    const edges=run.input.roads.map(([a,b],i)=>({id:`road-${i}`,from:`city-${a}`,to:`city-${b}`,dashed:i>=counted,active:!!state.pair&&(state.pair.includes(a)||state.pair.includes(b))}));
    return {...base,kind:'graph',nodes,edges,metrics:[['Rank',state.rank ?? 'Not chosen'],['Best rank',state.best]],
      note:state.pair ? `Cities ${state.pair.join(' and ')}: ${state.degree[state.pair[0]]} + ${state.degree[state.pair[1]]}${state.shared ? ' − 1 shared road' : ''} = ${state.rank}. Highlighted roads touch the chosen pair.` : 'Dashed roads have not been counted yet. Degree labels show the current counts, not future values.'};
  }
  if (id === '1606') {
    if (!Number.isInteger(run.input.k) || !Array.isArray(step.handled) || !Array.isArray(step.jobs)) return null;
    const {k,arrival,load}=run.input, current=step.request>=0 && step.request<arrival.length;
    const order=current ? Array.from({length:k},(_,offset)=>(step.request%k+offset)%k) : [];
    // Occupancy is based on the semantic jobs, not intermediate heap contents during a sift.
    const busy=new Map(step.jobs.filter(job=>job.start<=step.clock && job.end>step.clock).map(job=>[job.server,job]));
    const servers=Array.from({length:k},(_,i)=>({id:`server-${i}`,label:`S${i}`,busy:busy.has(i),reserved:i===step.server && !busy.has(i) && (step.phase==='free-pop' || (step.phase==='sift-compare' && step.sift?.heap==='free')),end:busy.get(i)?.end,handled:step.handled[i]}));
    const transfers={assign:current?{from:`Request R${step.request}`,to:`Server S${step.server}`,item:`R${step.request}`,reason:`Runs from ${step.clock} until ${step.clock+load[step.request]}. Its handled count is now ${step.handled[step.server]}.`}:null,
      drop:current?{from:`Request R${step.request}`,to:'Dropped',item:`R${step.request}`,reason:'Every server is busy. No server count increases.'}:null,
      'free-insert':step.released!=null?{from:'Completed work',to:`Free server S${step.released}`,item:`S${step.released}`,reason:`This server finished no later than arrival time ${step.clock}.`}:null};
    return {...base,kind:'servers',requestFlow:requestFlow(run,step),flow:serverFlow(servers),servers,order,active:step.server,values:step.handled,
      transfer:transfers[step.phase]??null,
      comparison:step.phase==='bisect-compare' && Number.isFinite(step.search?.value) ? comparison('Free server ID',step.search.value,'Search target',step.search.target,step.message):null,
      metrics:current?[['Request',`R${step.request}`],['Arrival',arrival[step.request]],['Duration',load[step.request]],['Preferred server',`S${step.request%k}`]]:[['Handled requests',step.handled.reduce((a,b)=>a+b,0)]],
      note:'Free/busy here describes time occupancy. The heap may temporarily differ while an entry is being inserted or removed. Counts increase only at the assignment step.'};
  }
  return null;
}

// Some older definitions omit number. Resolve only reviewed canonical URLs.
const URL_IDS = {
  'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/': '103',
  'https://leetcode.com/problems/maximum-number-of-visible-points/': '1610',
  'https://leetcode.com/problems/maximum-font-to-fit-a-sentence-in-a-screen/': '1618',
  'https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests/': '1606',
};
export function resolveAdapterId(definition) {
  const explicit = String(definition?.number ?? '');
  if (ADAPTERS[explicit]) return explicit;
  return URL_IDS[definition?.url] ?? null;
}
