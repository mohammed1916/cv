// Unique scene for Problem 283: the array as cells with the i pointer (scanned position)
// and the k pointer (write position). Zeroes are shaded and labelled in text as well.
// It reads only the frame it is given.
export default function MoveZeroesScene({ run, step }) {
  const arr = step.arr
  const done = step.phase === 'done'
  return <div className="mz-scene">
    <section aria-label="Array">
      <h4>Array (in-place)</h4>
      <div className="mz-cells">
        {arr.map((value, index) => {
          const isI = index === step.i
          const isK = index === step.k
          const classes = ['mz-cell', value === 0 ? 'mz-cell--zero' : '', isI ? 'mz-cell--i' : '', isK && !isI ? 'mz-cell--k' : '', done && index >= step.k ? 'mz-cell--tail' : ''].filter(Boolean).join(' ')
          return <div key={index} className="mz-col">
            <span className={classes}>{value}</span>
            <small>{isI ? 'i' : ''}{isI && isK ? ' · ' : ''}{isK ? 'k' : ''}</small>
          </div>
        })}
      </div>
      <p className="mz-legend">Shaded cells hold zero. Positions before k are the finished non-zero prefix.</p>
    </section>
    <section aria-label="Pointers">
      <h4>Pointers</h4>
      <div className="mz-trackers">
        <span className="mz-chip">k = {step.k}</span>
        <span className="mz-chip">i = {step.i < 0 ? '–' : step.i}</span>
        <span className="mz-chip">non-zero prefix length = {step.k}</span>
      </div>
    </section>
    {done && <p className="mz-result" role="status">Zeroes moved to the end: [{arr.join(', ')}]</p>}
    <style>{`
      .mz-scene{display:flex;flex-direction:column;gap:12px}
      .mz-scene h4{margin:0 0 6px;font-size:12px}
      .mz-cells{display:flex;gap:6px;flex-wrap:wrap}
      .mz-col{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:40px}
      .mz-col small{font-size:11px;font-weight:700;color:var(--text-muted);min-height:14px}
      .mz-cell{min-width:40px;text-align:center;padding:8px 6px;border:1px solid var(--border);border-radius:6px;font-weight:700;background:var(--surface)}
      .mz-cell--zero{background:#e5e7eb;color:#374151;border-style:dashed}
      .mz-cell--i{background:#fde68a;border:2px solid #d97706;color:#0f172a;}
      .mz-cell--k{background:#bfdbfe;border:2px solid #2563eb;color:#0f172a;}
      .mz-cell--tail{opacity:.85}
      .mz-legend{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .mz-trackers{display:flex;gap:8px;flex-wrap:wrap}
      .mz-chip{padding:3px 10px;border:1px solid var(--border);border-radius:999px;font-size:12px}
      .mz-result{margin:0;font-weight:700;color:#15803d}
    `}</style>
  </div>
}
