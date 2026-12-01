import { useState } from 'react'
import { motion } from 'framer-motion'
import { useVisualMotion } from './useVisualMotion.js'
import { useVisualSettings } from './context.js'
import { pageWindow, positionPercent } from './model.js'
export function Sequence({ values, label = 'Array', active = 0, segments = [], pointers = [], renderCell = value => String(value), children }) {
  const { settings } = useVisualSettings();
  const policy = useVisualMotion();
  const [selected, select] = useState(null);
  const page = pageWindow(values.length, active, selected);
  return <section className="viz2-sequence" aria-label={label}><h3>{label}</h3>
    <div className="viz2-scroll" tabIndex={0}><div className="viz2-cells">{values.slice(page.start, page.end).map((value, offset) => {
      const index = page.start + offset;
      return <motion.div key={index} className="viz2-slot" animate={{ y: index === active ? -4 : 0 }} transition={policy.transition}>
        <div className="viz2-cell" aria-current={index === active ? 'step' : undefined}>{renderCell(value, index)}{settings.indices === 'inside' && <small>[{index}]</small>}</div>
        {settings.indices === 'below' && <small>[{index}]</small>}
      </motion.div>
    })}</div>
    {settings.overlays && pointers.filter(p=>Number.isInteger(p.index)&&p.index>=page.start&&p.index<page.end).map(p=><div className="viz2-pointer-row" key={p.id} style={{width:(page.end-page.start)*64}}><motion.span initial={false} animate={{left:(p.index-page.start)*64+32}} transition={policy.transition}>↑ {p.label}</motion.span></div>)}
    {settings.overlays && segments.map(segment => {
      const start = Math.max(page.start, segment.start), end = Math.min(page.end - 1, segment.end);
      return <div className="viz2-segment-track" key={segment.id}>{start <= end && <motion.div initial={false} className="viz2-segment" data-tone={segment.tone} animate={{ marginLeft: (start - page.start) * 64, width: (end - start + 1) * 64 }} transition={policy.transition}><span>{segment.label} [{segment.start}…{segment.end}]</span></motion.div>}</div>
    })}</div>{children}
    {values.length > 32 && <nav aria-label={`${label} pages`}><p>Showing {page.start}–{page.end - 1} of {values.length} values. Pages preserve readable cells; segments may continue off page.</p><button disabled={!page.page} onClick={() => select(page.page - 1)}>Previous</button><button disabled={page.page === page.last} onClick={() => select(page.page + 1)}>Next</button><button onClick={() => select(null)}>Follow current</button></nav>}
  </section>
}
export function PointerLines({ min, max, pointers, label = 'Search bounds' }) {
  const { settings } = useVisualSettings(); const policy = useVisualMotion();
  if (!settings.overlays) return null;
  return <section aria-label={label}><h3>{label}</h3><p>{min} … {max}</p>{pointers.map(pointer => <div className="viz2-pointer-line" key={pointer.id}><span>{pointer.label}: {pointer.value ?? '—'}</span><div>{pointer.value != null && <motion.b animate={{ left: `${positionPercent(pointer.value, min, max)}%` }} transition={policy.transition}>●</motion.b>}</div></div>)}</section>
}
export function Comparison({ left, operator, right, reason }) {
  const policy=useVisualMotion();
  return <section aria-label="Comparison" className="viz2-comparison"><motion.strong key={`left-${left.value}`} initial={policy.enabled?{opacity:.4,y:-6}:false} animate={{opacity:1,y:0}} transition={policy.transition}>{left.label}: {String(left.value)}</motion.strong> <span>{operator}</span> <motion.strong key={`right-${right.value}`} initial={policy.enabled?{opacity:.4,y:-6}:false} animate={{opacity:1,y:0}} transition={policy.transition}>{right.label}: {String(right.value)}</motion.strong>{reason && <p>{reason}</p>}</section>
}
export function Transfer({ from, to, item, reason }) {
  return <section aria-label="Object transfer"><strong>{from} → {to}</strong><p>{item}: {reason}</p></section>
}
