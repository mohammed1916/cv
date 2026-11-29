// Unique scene for Problem 561: the original numbers, the sorted row with the pair being read,
// the pairs whose minimum has been counted, and the running total. It reads only the frame it is given.
export default function ArrayPartitionScene({ step }) {
  const { original, sorted, index, pair, chosen, total } = step
  const pairStart = index
  const isCurrent = position => pairStart >= 0 && (position === pairStart || position === pairStart + 1)
  const isCounted = position => chosen.includes(position)

  return <div className="ap-scene">
    <section aria-label="Original numbers">
      <h4>Original numbers</h4>
      <div className="ap-row">
        {original.map((value, position) => <span key={position} className="ap-cell"><b>{value}</b><small>{position}</small></span>)}
      </div>
    </section>
    <section aria-label="Sorted numbers">
      <h4>{sorted === null ? 'Sorted (not yet)' : 'Sorted ascending, read in pairs'}</h4>
      {sorted === null ? <span className="ap-empty">waiting for the sort</span> : <div className="ap-row">
        {sorted.map((value, position) => {
          const state = isCounted(position) ? ' ap-cell--counted' : isCurrent(position) ? ' ap-cell--current' : ''
          const role = position % 2 === 0 ? 'min' : 'max'
          return <span key={position} className={`ap-cell${state}`}>
            <b>{value}</b><small>{position} · {role}</small>
          </span>
        })}
      </div>}
    </section>
    <section aria-label="Current pair">
      <h4>Current pair</h4>
      {pair === null ? <span className="ap-empty">{step.phase === 'done' ? 'all pairs processed' : 'no pair selected'}</span>
        : <div className="ap-pair">({pair[0]}, {pair[1]}) → add <strong>{pair[0]}</strong></div>}
    </section>
    <section aria-label="Counted minimums">
      <h4>Minimums counted ({chosen.length})</h4>
      <div className="ap-row">
        {chosen.length === 0 ? <span className="ap-empty">none yet</span>
          : chosen.map(position => <span key={position} className="ap-cell ap-cell--counted"><b>{sorted[position]}</b></span>)}
      </div>
    </section>
    <div className="ap-total">Running total: <strong>{total}</strong></div>
    <style>{`
      .ap-scene{display:flex;flex-direction:column;gap:12px}
      .ap-scene h4{margin:0 0 6px;font-size:12px}
      .ap-row{display:flex;gap:6px;flex-wrap:wrap;min-height:34px}
      .ap-cell{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:6px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface2);font-family:monospace}
      .ap-cell b{font-size:13px;color:var(--text)}
      .ap-cell small{font-size:9px;color:var(--text-muted)}
      .ap-cell--current{border:2px solid #f97316;background:#ffedd5;color:#0f172a;}
      .ap-cell--current b{color:#111827}
      .ap-cell--counted{border:2px solid #0ea5e9;background:#e0f2fe;color:#0f172a;}
      .ap-cell--counted b{color:#0c4a6e}
      .ap-pair{font-family:monospace;font-size:13px}
      .ap-empty{color:var(--text-muted);font-size:12px}
      .ap-total{font-size:14px;color:var(--text)}
    `}</style>
  </div>
}
