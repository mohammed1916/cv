// Unique scene for Problem 435: intervals as bars on a shared number line, rows in end-time
// order, with kept bars, removed bars, the current interval, and the kept-end marker.
// It reads only the frame it is given, so seeking backward needs no history.
export default function IntervalTimelineScene({ run, step }) {
  const all = run.input
  const low = Math.min(...all.map(item => item.start))
  const high = Math.max(...all.map(item => item.end))
  const span = Math.max(1, high - low)
  const pct = value => `${((value - low) / span) * 100}%`
  const keptIndexes = new Set(step.kept.map(item => item.index))
  const removedIndexes = new Set(step.removed.map(item => item.index))
  return <div className="iv-scene">
    <section aria-label="Intervals in end-time order">
      <h4>Intervals sorted by end time</h4>
      <div className="iv-track">
        {step.order.map(item => {
          const status = keptIndexes.has(item.index) ? 'kept' : removedIndexes.has(item.index) ? 'removed' : 'pending'
          const current = step.current === item.index
          return <div key={item.index} className={`iv-row${current ? ' iv-row--current' : ''}`}>
            <span className="iv-label">[{item.start}, {item.end}]</span>
            <div className="iv-line">
              {step.keptEnd !== null && <i className="iv-kept-end" style={{ left: pct(step.keptEnd) }} aria-label={`kept end ${step.keptEnd}`} />}
              <b className={`iv-bar iv-bar--${status}`} style={{ left: pct(item.start), width: `calc(${pct(item.end)} - ${pct(item.start)})` }}>{status}</b>
            </div>
            <span className={`iv-status iv-status--${status}`}>{status}</span>
          </div>
        })}
      </div>
      <p className="iv-note">Number line from {low} to {high}. The dashed marker is the kept end: the next interval must start at or after it.</p>
    </section>
    <section aria-label="Counters">
      <h4>Counters</h4>
      <div className="iv-stats">
        <span>kept end <strong>{step.keptEnd === null ? '−∞' : step.keptEnd}</strong></span>
        <span>kept <strong>{step.kept.length}</strong></span>
        <span>removed <strong>{step.removedCount}</strong></span>
      </div>
    </section>
    <style>{`
      .iv-scene{display:flex;flex-direction:column;gap:12px}
      .iv-scene h4{margin:0 0 6px;font-size:12px}
      .iv-track{display:flex;flex-direction:column;gap:6px}
      .iv-row{display:grid;grid-template-columns:90px minmax(0,1fr) 64px;align-items:center;gap:8px;font-size:12px}
      .iv-row--current .iv-label{font-weight:700;color:#b45309}
      .iv-label{font-family:monospace}
      .iv-line{position:relative;height:22px;background:var(--surface2);border-radius:4px;overflow:hidden}
      .iv-bar{position:absolute;top:3px;bottom:3px;border-radius:3px;color:#111827;font-size:10px;line-height:16px;padding:0 4px;overflow:hidden;white-space:nowrap;font-style:normal}
      .iv-bar--kept{background:#86efac;border:1px solid #16a34a;color:#0f172a;}
      .iv-bar--removed{background:#fecaca;border:1px solid #dc2626;text-decoration:line-through;color:#0f172a;}
      .iv-bar--pending{background:#e5e7eb;border:1px solid #9ca3af;color:#0f172a;}
      .iv-kept-end{position:absolute;top:0;bottom:0;width:0;border-left:2px dashed #f59e0b}
      .iv-status{font-size:11px;text-align:center;border-radius:4px;padding:2px 0}
      .iv-status--kept{background:#dcfce7;color:#166534}
      .iv-status--removed{background:#fee2e2;color:#991b1b}
      .iv-status--pending{background:#f3f4f6;color:#4b5563}
      .iv-note{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .iv-stats{display:flex;gap:14px;flex-wrap:wrap;font-size:12px}
      .iv-stats strong{font-family:monospace}
    `}</style>
  </div>
}
