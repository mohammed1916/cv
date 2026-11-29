// Unique scene for Problem 565: the array as index cells, the walk's pointer chain,
// visited flags and the cycle sizes found so far. It reads only the frame it is given.
export default function ArrayNestingScene({ run, step }) {
  const nums = run.input
  const pathSet = new Set(step.path)
  return <div className="nest-scene">
    <section aria-label="Array cells">
      <h4>nums: index → value</h4>
      <div className="nest-cells">
        {nums.map((value, index) => {
          const className = ['nest-cell',
            step.visited[index] ? 'nest-cell--visited' : '',
            index === step.i ? 'nest-cell--start' : '',
            index === step.curr && step.phase !== 'done' ? 'nest-cell--curr' : '',
            pathSet.has(index) ? 'nest-cell--path' : ''].join(' ')
          return <div key={index} className={className} aria-label={`index ${index} value ${value}${step.visited[index] ? ' visited' : ''}`}>
            <small>{index}</small>
            <strong>{value}</strong>
            <em>{step.visited[index] ? 'visited' : 'unvisited'}</em>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Current walk">
      <h4>Current walk{step.i !== null && step.i !== undefined ? ` from ${step.i}` : ''}: size {step.size}</h4>
      <div className="nest-chain">
        {step.path.length === 0 ? <span className="nest-empty">no walk in progress</span>
          : step.path.map((index, position) => <span key={`${position}-${index}`} className="nest-link">{index}</span>)}
        {step.path.length > 0 && step.phase !== 'record' && <span className="nest-next">→ {step.curr}</span>}
      </div>
    </section>
    <section aria-label="Cycles found">
      <h4>Cycles found (longest {step.longest})</h4>
      <div className="nest-chain">
        {step.cycles.length === 0 ? <span className="nest-empty">none yet</span>
          : step.cycles.map(cycle => <span key={cycle.start} className={`nest-cycle${cycle.size === step.longest ? ' nest-cycle--best' : ''}`}>start {cycle.start}: size {cycle.size}</span>)}
      </div>
    </section>
    <style>{`
      .nest-scene{display:flex;flex-direction:column;gap:12px;padding:8px}
      .nest-scene h4{margin:0 0 6px;font-size:12px}
      .nest-cells{display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:6px}
      .nest-cell{border:1px solid var(--border,#d1d5db);border-radius:6px;padding:4px;text-align:center;font-size:11px;background:var(--surface2,#fff)}
      .nest-cell strong{display:block;font-size:16px}
      .nest-cell small,.nest-cell em{display:block;color:var(--text-muted,#6b7280);font-style:normal}
      .nest-cell--visited{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .nest-cell--path{box-shadow:inset 0 -4px 0 #38bdf8}
      .nest-cell--start{border:2px solid #7c3aed}
      .nest-cell--curr{border:2px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .nest-chain{display:flex;gap:6px;flex-wrap:wrap;min-height:30px;align-items:center;font-size:13px}
      .nest-link{padding:4px 8px;border-radius:4px;background:#e0f2fe;color:#0c4a6e;font-weight:700}
      .nest-next{padding:4px 8px;border-radius:4px;background:#fef3c7;font-weight:700;color:#0f172a;}
      .nest-cycle{padding:4px 8px;border-radius:4px;border:1px solid #cbd5e1}
      .nest-cycle--best{border:2px solid #16a34a;background:#dcfce7;font-weight:700;color:#0f172a;}
      .nest-empty{color:var(--text-muted,#6b7280);font-size:12px}
    `}</style>
  </div>
}
