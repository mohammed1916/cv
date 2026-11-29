// Union-find parent tiles beside the adjacency matrix. The checked pair is outlined in both views.
export default function NumberOfProvincesScene({ run, step }) {
  const matrix = step.matrix ?? run.input
  const n = matrix.length
  const [a, b] = step.pair ?? []
  const isPair = index => index === a || index === b
  const isRoot = index => step.parent[index] === index

  return (
    <div className="np-scene">
      <div className="np-message">{step.message}</div>

      <section aria-label="Union-find state">
        <h4>Union-find: city → parent</h4>
        <div className="np-tiles">
          {Array.from({ length: n }, (_, index) => (
            <div key={index} className={`np-tile${isRoot(index) ? ' np-tile--root' : ''}${isPair(index) ? ' np-tile--pair' : ''}`}>
              {index} → {isRoot(index) ? 'ROOT' : step.parent[index]}
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Adjacency matrix">
        <h4>isConnected</h4>
        <div className="np-matrix" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {matrix.flatMap((row, i) => row.map((value, j) => {
            const hit = a !== null && a !== undefined && ((i === a && j === b) || (i === b && j === a))
            return (
              <div key={`${i}-${j}`} className={`np-cell${value === 1 ? ' np-cell--link' : ''}${hit ? ' np-cell--hit' : ''}`}>
                {value}
              </div>
            )
          }))}
        </div>
      </section>

      <div className="np-count">
        Provinces so far: <b>{step.provinces}</b>
        {step.phase === 'done' && <span className="np-final"> (result {run.result})</span>}
      </div>

      <style>{`
        .np-scene{display:flex;flex-direction:column;gap:12px}
        .np-scene h4{margin:0 0 6px;font-size:12px}
        .np-message{font-size:12px;font-weight:600}
        .np-tiles{display:flex;flex-wrap:wrap;gap:6px}
        .np-tile{padding:6px 8px;border:1px solid var(--border);border-radius:4px;font-size:11px;font-weight:600;background:var(--surface2)}
        .np-tile--root{background:var(--tint-green-bg);color:var(--tint-green-ink)}
        .np-tile--pair{border:2px solid #0ea5e9}
        .np-matrix{display:grid;gap:4px;max-width:420px}
        .np-cell{aspect-ratio:1;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;font-size:12px;font-weight:600;background:#f5f5f5;color:#111827}
        .np-cell--link{background:var(--tint-green-ink-dark-bg);color:var(--tint-green-ink-dark-ink);}
        .np-cell--hit{background:#ef4444;color:#fff;border-color:#b91c1c}
        .np-count{font-size:13px}
        .np-count b{font-variant-numeric:tabular-nums}
        .np-final{color:#15803d}
        .np-scene{min-width:0;max-width:100%}
        .np-tile{max-width:100%;overflow-wrap:anywhere}
        .np-matrix{width:100%;max-width:min(420px,100%)}
        .np-cell{min-width:0;overflow:hidden}
        @media (max-width:420px){
          .np-scene{gap:10px}
          .np-tiles{gap:4px}
          .np-tile{padding:4px 6px;font-size:10px}
          .np-matrix{gap:3px}
          .np-cell{font-size:10px}
        }
      `}</style>
    </div>
  )
}
