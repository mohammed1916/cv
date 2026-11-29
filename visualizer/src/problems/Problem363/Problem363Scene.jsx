// Unique scene for Problem 363: the matrix with the active column range, the current row, the
// best rectangle found so far, and the sorted prefix list used for the lower-bound search.
// It reads only the frame it is given.
export default function Problem363Scene({ run, step }) {
  const { matrix } = run.input
  const inRange = c => step.left !== null && step.right !== null && c >= step.left && c <= step.right
  const inBest = (r, c) => step.bestRect && r >= step.bestRect.top && r <= step.bestRect.bottom && c >= step.bestRect.left && c <= step.bestRect.right
  return <div className="p363-scene">
    <section aria-label="Matrix">
      <h4>Matrix (K = {run.input.K})</h4>
      <div className="p363-grid" style={{ gridTemplateColumns: `repeat(${matrix[0].length}, minmax(0, 1fr))` }}>
        {matrix.map((row, r) => row.map((value, c) => {
          const cls = [
            'p363-cell',
            inRange(c) ? 'p363-cell--range' : '',
            step.row === r && inRange(c) && step.right === c ? 'p363-cell--row' : '',
            inBest(r, c) ? 'p363-cell--best' : '',
          ].join(' ')
          return <span key={`${r}-${c}`} className={cls}>{value}</span>
        }))}
      </div>
      <p className="p363-caption">
        {step.left === null ? 'No column range yet.' : `Column range [${step.left}..${step.right < step.left ? step.left : step.right}]`}
        {step.row !== null ? ` · row ${step.row}` : ''}
      </p>
    </section>
    <section aria-label="Row sums and running total">
      <h4>Row sums for this column range</h4>
      <div className="p363-row">
        {step.colSums === null ? <span className="p363-empty">waiting</span>
          : step.colSums.map((sum, i) => <span key={i} className={`p363-sum${step.row === i ? ' p363-sum--active' : ''}`}>{sum}</span>)}
      </div>
      {step.running !== null && <p className="p363-caption">running = {step.running}, target = running - K = {step.target}</p>}
    </section>
    <section aria-label="Sorted prefixes">
      <h4>Sorted prefixes</h4>
      <div className="p363-row">
        {step.prefixes === null ? <span className="p363-empty">none</span>
          : step.prefixes.map((item, i) => <span key={`${i}-${item.value}`} className={`p363-sum${step.found === item.value ? ' p363-sum--found' : ''}`}>{item.value}</span>)}
      </div>
      {step.found !== null && <p className="p363-caption">Smallest prefix ≥ target: {step.found}. Candidate rectangle sum: {step.candidate}</p>}
    </section>
    <div className="p363-best" role="status">Best so far: {step.best === null ? 'none' : step.best}</div>
    <style>{`
      .p363-scene{display:flex;flex-direction:column;gap:12px}
      .p363-scene h4{margin:0 0 6px;font-size:12px}
      .p363-grid{display:grid;gap:4px}
      .p363-cell{padding:8px 4px;border:1px solid var(--border);border-radius:4px;text-align:center;font-weight:700;font-size:12px;background:var(--surface2)}
      .p363-cell--range{background:#dbeafe;border-color:#0ea5e9;color:#0c4a6e}
      .p363-cell--row{background:#fbbf24;border-color:#f59e0b;color:#8a3c0d}
      .p363-cell--best{outline:3px solid #22c55e}
      .p363-row{display:flex;gap:4px;flex-wrap:wrap;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .p363-sum{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px;font-weight:700}
      .p363-sum--active{background:#fbbf24;color:#0f172a;}
      .p363-sum--found{background:#bbf7d0;border-color:#16a34a;color:#0f172a;}
      .p363-caption{margin:4px 0 0;font-size:11px;color:var(--text-muted)}
      .p363-empty{color:var(--text-muted);font-size:12px}
      .p363-best{padding:8px;border-radius:6px;border:2px solid #86efac;background:#dcfce7;color:#15803d;font-weight:700;text-align:center}
    `}</style>
  </div>
}
