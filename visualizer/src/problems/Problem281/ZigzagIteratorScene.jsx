// Unique scene for Problem 281: each vector is a lane with a cursor, the queue shows which
// vector comes next, and the output row shows the interleaved values in order.
export default function ZigzagIteratorScene({ run, step }) {
  const lanes = run.input
  return <div className="zz-scene">
    {lanes.map((vector, id) => {
      const queued = step.queue.find(item => item.id === id)
      const isCurrent = step.current?.id === id
      return <section key={id} aria-label={`Vector ${id + 1}`} className="zz-lane">
        <h4>Vector {id + 1} {queued ? `· queued at cursor ${queued.index}` : isCurrent ? '· being taken' : vector.length === 0 ? '· empty' : '· not in queue'}</h4>
        <div className="zz-cells">
          {vector.length === 0 ? <span className="zz-empty">no values</span> : vector.map((value, index) => {
            const cursor = (queued && queued.index === index) || (isCurrent && step.current.index === index)
            const used = step.current && isCurrent ? index < step.current.index : queued ? index < queued.index : vector.length > 0 && step.phase === 'done'
            return <span key={index} className={`zz-cell${cursor ? ' zz-cell--cursor' : ''}${used ? ' zz-cell--used' : ''}`}>{value}</span>
          })}
        </div>
      </section>
    })}
    <section aria-label="Queue" className="zz-block">
      <h4>Queue (front first)</h4>
      <div className="zz-queue">
        {step.queue.length === 0 ? <span className="zz-empty">empty: hasNext is false</span>
          : step.queue.map(item => <span key={`${item.id}-${item.index}`} className="zz-chip">v{item.id + 1} @ {item.index}</span>)}
      </div>
    </section>
    <section aria-label="Returned values" className="zz-block">
      <h4>Returned ({step.output.length} of {run.result.length})</h4>
      <div className="zz-queue">
        {step.output.length === 0 ? <span className="zz-empty">nothing returned yet</span>
          : step.output.map((value, index) => <span key={index} className={`zz-out${step.phase === 'emit' && index === step.output.length - 1 ? ' zz-out--new' : ''}`}>{value}</span>)}
      </div>
    </section>
    <style>{`
      .zz-scene{display:flex;flex-direction:column;gap:10px}
      .zz-scene h4{margin:0 0 6px;font-size:12px}
      .zz-cells,.zz-queue{display:flex;gap:6px;flex-wrap:wrap;min-height:34px;align-items:center}
      .zz-cell,.zz-out,.zz-chip{padding:6px 10px;border:1px solid var(--border);border-radius:6px;font-weight:600;font-size:13px}
      .zz-cell--used{opacity:.45}
      .zz-cell--cursor{border:2px solid #4338ca;background:#c7d2fe;color:#0f172a;}
      .zz-chip{background:#e0e7ff;font-size:12px;color:#0f172a;}
      .zz-out{background:#f0fdf4;border-color:#86efac;color:#15803d}
      .zz-out--new{border:2px solid #16a34a}
      .zz-empty{color:var(--text-muted);font-size:12px}
      .zz-block{padding:6px;border-radius:6px;background:var(--surface)}
    `}</style>
  </div>
}
