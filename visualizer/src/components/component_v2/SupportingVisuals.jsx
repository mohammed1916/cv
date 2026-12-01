import { motion } from 'framer-motion'
import { useVisualMotion } from './useVisualMotion.js'
import { EntityFlow } from './EntityFlow.jsx'
import { useState } from 'react'
import { adaptFrame, ADAPTERS } from './adapters/registry.js'
import { Sequence, PointerLines, Comparison, Transfer } from './Sequence.jsx'
import { Graph } from './Graph.jsx'
import { LinkedList } from './Structures.jsx'
import { Histogram, IntervalTrack } from './Measures.jsx'

export function FrameVisual({ model }) {
  const policy=useVisualMotion();
  if (!model) return null;
  return <section className="viz2-support" aria-label={model.title} data-viz-frame={model.frameIndex}>
    {model.kind==='sequence' && <Sequence label={model.title} values={model.values} active={model.active} segments={model.segments} pointers={model.pointers} />}
    {model.kind==='bounds' && <PointerLines label={model.title} min={model.min} max={model.max} pointers={model.pointers} />}
    {model.kind==='histogram' && <Histogram label={model.title} values={model.values} threshold={model.threshold} active={model.active ?? -1} segments={model.segments} />}
    {model.kind==='graph' && <Graph label={model.title} nodes={model.nodes} edges={model.edges} />}
    {model.kind==='intervals' && <><IntervalTrack label="Original intervals in processing order" intervals={model.ordered} min={model.min} max={model.max}/><IntervalTrack label="Merged blocks" intervals={model.output} min={model.min} max={model.max}/><ul>{model.output.map(block=><li key={block.id}>{block.label} ← {block.sources.join(', ')}</li>)}</ul></>}
    {model.kind==='list' && <><LinkedList label={model.title} nodes={model.nodes} links={model.links} active={model.active}/>{model.rewrites?.map(text=><p key={text}>{text}</p>)}</>}
    {model.kind==='rows' && model.rows.map(row=><Sequence key={row.id} label={row.label} values={row.values} active={-1}/>) }
    {model.kind==='servers' && <>
      <ol className="viz2-teaching-steps"><li>Read the request arrival and duration.</li><li>Release servers whose work ends at or before this arrival.</li><li>Start at the preferred server; walk forward and wrap to 0 until a free server is found. Drop the request if none is free.</li><li>Assign the request and increment only that server’s count.</li></ol>
      {model.order.length>0 && <p>Circular search order: {model.order.map(id=>`S${id}`).join(' → ')}</p>}
      <div className="viz2-server-cards">{model.servers.map(server=><div key={server.id}><strong>{server.label}</strong><span>{server.busy?`Busy until ${server.end}`:server.reserved?'Reserved for this request':'Free at this time'}</span><span>Handled {server.handled}</span></div>)}</div>
      <Sequence label="Requests handled per server" values={model.values} active={model.active} pointers={model.active>=0?[{id:'selected',label:'Selected server',index:model.active}]:[]} />
    </>}
    {model.requestFlow && <EntityFlow label="Request movement" containers={model.requestFlow} caption="Each request keeps its identity as it arrives, is scheduled on one server, or is dropped. Scheduled does not mean finished executing."/>}
    {model.flow && <EntityFlow label="State transitions" containers={model.flow} caption={model.message}/> }
    {model.comparison && <Comparison {...model.comparison} />}
    {model.comparisons?.map((comparison,index)=><Comparison key={index} {...comparison}/>)}
    {model.transfer && <Transfer {...model.transfer} />}
    {model.metrics?.length>0 && <dl className="viz2-metrics">{model.metrics.map(([label,value])=><div key={label}><dt>{label}</dt><motion.dd key={String(value)} initial={policy.enabled?{opacity:.4,y:-6}:false} animate={{opacity:1,y:0}} transition={policy.transition}>{String(value)}</motion.dd></div>)}</dl>}
    {model.note && <p>{model.note}</p>}
    <p aria-label="Current step">{model.message}</p>
  </section>
}
export function SupportingVisuals({ problem, run, step, frameIndex, runKey=0 }) {
  const [open,setOpen]=useState(false);
  const descriptor=ADAPTERS[String(problem)];
  if (!descriptor) return null;
  // Closed panels do no adapter or rendering work; the original scene remains primary.
  const model=open?adaptFrame(problem,run,step,frameIndex):null;
  return <details className="viz2-supporting" open={open} onToggle={event=>setOpen(event.currentTarget.open)}>
    <summary>Explore supporting visuals: {descriptor.title}</summary>
    {open && (model ? <FrameVisual key={runKey} model={model} /> : <p>This frame does not match the registered supporting-view contract.</p>)}
  </details>
}
