// Unique scene for Problem 347: value cards, the frequency bucket rows (highest count first),
// and the growing result list. It reads only the frame it is given.
export default function TopKFrequentScene({ run, step }) {
  const maxFreq = Math.max(1, ...step.counts.map(entry => entry.count))
  const rows = []
  for (let f = maxFreq; f >= 1; f--) rows.push(f)
  const inResult = new Set(step.result)
  return <div className="tk-scene">
    <section aria-label="Counts">
      <h4>Counts (value × times)</h4>
      <div className="tk-counts">
        {step.counts.length === 0 ? <span className="tk-empty">none yet</span>
          : step.counts.map(({ value, count }) => <span key={value} className={`tk-card${step.activeValue === value ? ' tk-card--active' : ''}${inResult.has(value) ? ' tk-card--picked' : ''}`}>
            {value}<small>×{count}</small>
          </span>)}
      </div>
    </section>
    <section aria-label="Frequency buckets">
      <h4>Buckets: index = count (highest first)</h4>
      <div className="tk-buckets">
        {rows.map(f => {
          const contents = step.buckets[f] ?? []
          const current = step.activeFreq === f
          return <div key={f} className={`tk-row${current ? ' tk-row--current' : ''}`}>
            <b>bucket {f}</b>
            <div className="tk-row-values">{contents.length === 0 ? <span className="tk-empty">empty</span>
              : contents.map(value => <span key={value} className={`tk-chip${step.activeValue === value && current ? ' tk-chip--active' : ''}`}>{value}</span>)}</div>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Result">
      <h4>Result ({step.result.length} of k = {run.input.k})</h4>
      <div className="tk-result">
        {step.result.length === 0 ? <span className="tk-empty">nothing collected yet</span>
          : step.result.map((value, index) => <span key={`${index}-${value}`} className="tk-out">{value}</span>)}
      </div>
    </section>
    <style>{`
      .tk-scene{display:flex;flex-direction:column;gap:12px;padding:12px}
      .tk-scene h4{margin:0 0 6px;font-size:12px}
      .tk-counts,.tk-result{display:flex;gap:6px;flex-wrap:wrap;min-height:34px}
      .tk-card{display:flex;flex-direction:column;align-items:center;padding:6px 10px;border:1px solid #a855f7;border-radius:6px;background:#f5f3ff;color:#581c87;font-weight:700}
      .tk-card small{font-size:11px;font-weight:600}
      .tk-card--active{outline:3px solid #f59e0b}
      .tk-card--picked{background:#ede9fe;border-width:2px;color:#0f172a;}
      .tk-buckets{display:flex;flex-direction:column;gap:6px}
      .tk-row{display:grid;grid-template-columns:90px 1fr;gap:8px;align-items:center;padding:6px;border:1px solid var(--border,#d1d5db);border-radius:6px}
      .tk-row--current{border-color:#f59e0b;background:#fffbeb;color:#0f172a;}
      .tk-row-values{display:flex;gap:6px;flex-wrap:wrap}
      .tk-chip{padding:4px 8px;border-radius:4px;background:#ede9fe;color:#581c87;font-weight:700}
      .tk-chip--active{background:#fbbf24;color:#111827}
      .tk-out{padding:6px 10px;border-radius:4px;border:1px solid #22c55e;background:#dcfce7;color:#14532d;font-weight:700}
      .tk-empty{color:var(--text-muted,#6b7280);font-size:12px}
    `}</style>
  </div>
}
