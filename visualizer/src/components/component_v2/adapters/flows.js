// Frame-indexed identities are cached per run; seeking never mutates the trace or replays operations.
const histogramFlows = new WeakMap();
export function histogramFlow(run, frameIndex) {
  if (!histogramFlows.has(run)) {
    let previous=[];
    const frames=run.frames.map(step=>{
      const current=step.stack.map(entry=>{
        const existing=previous.find(item=>item.start===entry.start&&item.height===entry.h);
        return {id:existing?.id??`bar-${step.i}`,label:`Height ${entry.h}`,detail:`Starts at ${entry.start}`,start:entry.start,height:entry.h};
      });
      const outgoing=previous.filter(item=>!current.some(next=>next.id===item.id));
      const incoming=step.i>=0 && ['iterate','pop'].includes(step.phase) && !current.some(item=>item.id===`bar-${step.i}`)
        ? [{id:`bar-${step.i}`,label:`Height ${step.h}`,detail:`Current bar ${step.i}`,active:true}] : [];
      previous=current;
      return [{id:'incoming',label:'Current bar',items:incoming},{id:'stack',label:'Unfinished rectangles',kind:'stack',items:current},{id:'popped',label:'Rectangle to evaluate',items:outgoing}];
    });
    histogramFlows.set(run,frames);
  }
  return histogramFlows.get(run)[frameIndex];
}
export function traversalFlow(step) {
  const queued=new Set(step.queue.map(node=>node.id));
  const active=step.activeIds??new Set();
  const visited=step.visitedIds??new Set();
  const item=node=>({id:`node-${node.id}`,label:String(node.val),detail:`Node #${node.id}`});
  return [
    {id:'unseen',label:'Not queued yet',items:step.allNodes.filter(node=>!queued.has(node.id)&&!active.has(node.id)&&!visited.has(node.id)).map(item)},
    {id:'queue',label:'Waiting FIFO queue',kind:'queue',items:step.queue.map(item)},
    {id:'current',label:'Current node',items:step.allNodes.filter(node=>active.has(node.id)&&!queued.has(node.id)).map(item)},
    {id:'visited',label:'Visited nodes',items:step.allNodes.filter(node=>visited.has(node.id)&&!active.has(node.id)&&!queued.has(node.id)).map(item)},
  ];
}
export function serverFlow(servers) {
  const item=server=>({id:server.id,label:server.label,detail:server.busy?`Until ${server.end}`:`Handled ${server.handled}`});
  return [{id:'free',label:'Free servers',items:servers.filter(s=>!s.busy&&!s.reserved).map(item)},
    {id:'reserved',label:'Reserved for request',items:servers.filter(s=>s.reserved).map(item)},
    {id:'busy',label:'Executing requests',items:servers.filter(s=>s.busy).map(item)}];
}

export function requestFlow(run,step) {
  const {k,arrival,load}=run.input;
  const containers=[{id:'upcoming',label:'Upcoming requests',items:[]},{id:'current',label:'Current request',items:[]},
    ...Array.from({length:k},(_,server)=>({id:`server-${server}`,label:`Scheduled on S${server}`,items:[]})),{id:'dropped',label:'Dropped requests',items:[]}];
  const byId=new Map(containers.map(container=>[container.id,container]));
  const jobs=new Map(step.jobs.map(job=>[job.request,job]));
  const finishedScheduling=step.request<0 && step.phase!=='start';
  arrival.forEach((time,i)=>{
    const job=jobs.get(i);
    const destination=job?`server-${job.server}`:finishedScheduling || i<step.request || (i===step.request&&step.phase==='drop')?'dropped':i===step.request?'current':'upcoming';
    byId.get(destination).items.push({id:`request-${i}`,label:`R${i}`,detail:job?`${job.start} → ${job.end}`:`Arrives ${time} · duration ${load[i]}`,active:i===step.request});
  });
  return containers;
}
