import { motion } from 'framer-motion'
import { useVisualMotion } from './useVisualMotion.js'
import { useState } from 'react'
import { pageWindow } from './model.js'
import { useVisualSettings } from './context.js'
import { Sequence } from './Sequence.jsx'
// A histogram extends the same indexed sequence; threshold and area are independent overlays.
export function Histogram({ values, threshold, active, segments, label = 'Histogram' }) {
  const { settings } = useVisualSettings();
  const policy=useVisualMotion();
  const scale = values.reduce((max, value) => Number.isFinite(value) ? Math.max(max, Math.abs(value)) : max, Math.max(1, Math.abs(threshold || 0)));
  return <Sequence values={values} active={active} segments={segments} label={label} renderCell={value => <div style={{ height: 150, position: 'relative', display: 'flex', alignItems: 'end' }}>
    <motion.div initial={false} animate={{height:`${Math.abs(value) / scale * 100}%`}} transition={policy.transition} style={{ width: '100%', minHeight: 2, background: 'var(--primary, #8b5cf6)' }} />
    {settings.labels && <span style={{ position: 'absolute', top: 0 }}>{value}</span>}
    {settings.overlays && threshold != null && <motion.span initial={false} animate={{bottom:`${Math.abs(threshold) / scale * 100}%`}} transition={policy.transition} title={`Threshold ${threshold}`} style={{ position: 'absolute', left: -10, right: -10, borderTop: '2px dashed currentColor' }} />}
  </div>}><p>{threshold != null ? `Dashed divider: ${threshold}. ` : ''}Bar height represents magnitude; the label preserves the signed value.</p></Sequence>
}
export function IntervalTrack({ intervals, min, max, label = 'Intervals' }) {
  const { settings } = useVisualSettings();
  const policy=useVisualMotion();
  const [selected,setSelected]=useState(0);
  const page=pageWindow(intervals.length,0,selected,16);
  if (!(max > min)) return <p>Provide a non-empty coordinate domain.</p>;
  return <section aria-label={label}><h3>{label}</h3><p>Domain {min} … {max}</p>{intervals.slice(page.start,page.end).map(interval => <div key={interval.id} style={{ position: 'relative', height: 40 }}>
    <motion.div initial={false} animate={{left:`${Math.max(0, (interval.start-min)/(max-min)*100)}%`,width:`${Math.max(0,(Math.min(max,interval.end)-Math.max(min,interval.start))/(max-min)*100)}%`}} transition={policy.transition} style={{ position: 'absolute', minWidth: 2, borderBottom: '4px solid var(--primary, #8b5cf6)' }}>{settings.labels && <span>{interval.label} [{interval.start}, {interval.end}]</span>}</motion.div>
  </div>)}{page.count>16 && <nav aria-label={`${label} pages`}><p>Intervals {page.start}–{page.end-1} of {page.count}</p><button disabled={!page.page} onClick={()=>setSelected(page.page-1)}>Previous</button><button disabled={page.page===page.last} onClick={()=>setSelected(page.page+1)}>Next</button></nav>}</section>
}
export function CoordinatePlane({ points, xDomain, yDomain, renderOverlay, label = 'Coordinate plane' }) {
  const { settings } = useVisualSettings();
  const policy=useVisualMotion();
  const scale = Math.min(600 / (xDomain[1]-xDomain[0]), 400 / (yDomain[1]-yDomain[0]));
  const project = point => ({ x: (point.x-xDomain[0])*scale, y: 400-(point.y-yDomain[0])*scale });
  if (!(xDomain[1] > xDomain[0]) || !(yDomain[1] > yDomain[0])) return <p>Provide non-empty coordinate domains.</p>;
  if (points.length > 100) return <p>{points.length} points: supply an explicit spatial cluster or smaller region.</p>;
  const origin = project({x:0,y:0});
  return <section aria-label={label}><p>x: {xDomain.join(' … ')}; y: {yDomain.join(' … ')}</p><svg className="viz2-graph" viewBox="-30 -30 660 460" role="img" aria-label={label}>
    {origin.y >= 0 && origin.y <= 400 && <line x1="0" y1={origin.y} x2="600" y2={origin.y} stroke="currentColor" />}
    {origin.x >= 0 && origin.x <= 600 && <line x1={origin.x} y1="0" x2={origin.x} y2="400" stroke="currentColor" />}
    {settings.overlays && renderOverlay?.(project)}
    {points.map(point => { const p = project(point); return <g key={point.id}><motion.circle initial={false} animate={{cx:p.x,cy:p.y}} transition={policy.transition} r="5" fill="var(--primary, #8b5cf6)" />{settings.labels && <motion.text initial={false} animate={{x:p.x+8,y:p.y}} transition={policy.transition}>{point.label ?? point.id}</motion.text>}</g> })}
  </svg></section>
}
