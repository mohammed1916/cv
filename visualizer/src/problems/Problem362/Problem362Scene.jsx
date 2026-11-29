// Unique scene for Problem 362: a timeline of hits with the query window band, plus the queue.
// It reads only the frame it is given, so seeking backward needs no history.
export default function Problem362Scene({ run, step }) {
  const { hits, timestamp, windowSize } = run.input
  const max = Math.max(timestamp, ...(hits.length ? hits : [0]), 1)
  const pct = value => `${(value / max) * 100}%`
  const cutoff = step.cutoff
  const bandLeft = cutoff === null ? null : Math.max(cutoff, 0)
  const expiredQueued = time => cutoff !== null && time <= cutoff

  return <div className="p362-scene">
    <section aria-label="Hit timeline">
      <h4>Timeline (0 to {max} s)</h4>
      <div className="p362-track">
        {bandLeft !== null && <div className="p362-band" style={{ left: pct(bandLeft), width: `${((timestamp - bandLeft) / max) * 100}%` }} />}
        {step.items.map(item => {
          const cls = item.status === 'pending' ? 'pending'
            : item.status === 'evicted' ? 'evicted'
            : expiredQueued(item.time) ? 'expired' : 'live'
          const current = step.hitIndex === item.index
          return <span key={item.index} className={`p362-dot p362-dot--${cls}${current ? ' p362-dot--current' : ''}`}
            style={{ left: pct(item.time) }} title={`hit ${item.index + 1}: ${item.time}s (${item.status})`}>{item.index + 1}</span>
        })}
        <span className="p362-query" style={{ left: pct(timestamp) }} aria-label="query time">query</span>
      </div>
      <p className="p362-caption">Window: ({cutoff === null ? 'not computed yet' : `${cutoff}, ${timestamp}`}] of {windowSize} seconds</p>
    </section>
    <section aria-label="Queue">
      <h4>Queue ({step.queue.length} held)</h4>
      <div className="p362-queue">
        {step.queue.length === 0 ? <span className="p362-empty">empty</span>
          : step.queue.map((time, index) => <span key={`${index}-${time}`} className={`p362-cell${expiredQueued(time) ? ' p362-cell--expired' : ''}`}>{time}s</span>)}
      </div>
    </section>
    {step.result !== null && <div className="p362-result" role="status">getHits({timestamp}) = {step.result}</div>}
    <style>{`
      .p362-scene{display:flex;flex-direction:column;gap:12px}
      .p362-scene h4{margin:0 0 6px;font-size:12px}
      .p362-track{position:relative;height:56px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .p362-band{position:absolute;top:0;bottom:0;background:rgba(59,130,246,.15)}
      .p362-dot{position:absolute;top:14px;transform:translateX(-50%);width:22px;height:22px;border-radius:50%;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;color:#111827}
      .p362-dot--pending{border:1px dashed #9ca3af;background:transparent;color:#6b7280}
      .p362-dot--live{background:#10b981;border:2px solid #059669;color:#fff}
      .p362-dot--expired{background:#fde68a;border:2px solid #d97706;color:#0f172a;}
      .p362-dot--evicted{background:#fee2e2;border:2px solid #dc2626;color:#991b1b;text-decoration:line-through}
      .p362-dot--current{box-shadow:0 0 0 3px #fbbf24}
      .p362-query{position:absolute;bottom:2px;transform:translateX(-50%);font-size:10px;color:#1e40af;font-weight:700}
      .p362-caption{margin:4px 0 0;font-size:11px;color:var(--text-muted)}
      .p362-queue{display:flex;gap:4px;flex-wrap:wrap;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .p362-cell{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700;font-size:12px}
      .p362-cell--expired{border-color:#d97706;background:#fef3c7;color:#92400e}
      .p362-empty{color:var(--text-muted);font-size:12px}
      .p362-result{padding:8px;border-radius:6px;border:2px solid #86efac;background:#dcfce7;color:#15803d;font-weight:700;text-align:center}
    `}</style>
  </div>
}
