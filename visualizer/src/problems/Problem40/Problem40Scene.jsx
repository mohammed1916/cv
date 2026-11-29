// Unique scene for Problem 40: sorted candidate strip showing which index is in use,
// the skip-run over equal values, the recursion tree and the recorded combinations.
export default function CombinationSumIIScene({ run, step }) {
  const nodes = step.nodes ?? []
  const skipping = step.phase === 'skip'
  return <div className="cs40-scene">
    <section aria-label="Sorted candidates">
      <h4>Candidates (sorted, each index used at most once)</h4>
      <div className="cs40-row">
        {step.sorted.map((value, index) => {
          const current = step.i === index
          const equalRun = step.i !== null && value === step.sorted[step.i] && index > step.i && skipping
          return <span key={index} className={`cs40-chip${current ? ' cs40-chip--current' : ''}${equalRun ? ' cs40-chip--skipped' : ''}`}>
            {value}{current ? <small> i</small> : null}
          </span>
        })}
      </div>
    </section>
    <section aria-label="Current path and total">
      <h4>Path {step.path.length ? `[${step.path.join(', ')}]` : '(empty)'} · total {step.total} of target {run.input.target}</h4>
      <div className="cs40-meter" role="img" aria-label={`total ${step.total} of target ${run.input.target}`}>
        <div className="cs40-meter-fill" style={{ width: `${Math.min(100, (step.total / run.input.target) * 100)}%` }} />
      </div>
    </section>
    <section aria-label="Recursion tree">
      <h4>Recursion tree ({nodes.length} calls so far)</h4>
      <ul className="cs40-tree">
        {nodes.map(node => <li key={node.id} style={{ paddingLeft: `${node.depth * 14}px` }}
          className={node.id === step.activeNode ? 'cs40-node cs40-node--active' : 'cs40-node'}>
          dfs(i={node.i}, total={node.total}) [{node.path.join(', ')}]
        </li>)}
      </ul>
    </section>
    <section aria-label="Recorded combinations">
      <h4>Results ({step.res.length} of {run.result.length})</h4>
      <div className="cs40-row">
        {step.res.length === 0 ? <span className="cs40-empty">none recorded yet</span>
          : step.res.map((combo, index) => <span key={index} className={`cs40-result${step.phase === 'found' && index === step.res.length - 1 ? ' cs40-result--new' : ''}`}>[{combo.join(', ')}]</span>)}
      </div>
    </section>
    <style>{`
      .cs40-scene{display:flex;flex-direction:column;gap:12px}
      .cs40-scene h4{margin:0 0 6px;font-size:12px}
      .cs40-row{display:flex;gap:6px;flex-wrap:wrap;min-height:32px}
      .cs40-chip{padding:6px 10px;border:1px solid var(--border);border-radius:6px;font-weight:700}
      .cs40-chip--current{background:#fbbf24;border-color:#b45309;color:#0f172a;}
      .cs40-chip--skipped{background:#e5e7eb;text-decoration:line-through;color:#6b7280}
      .cs40-chip small{font-weight:400}
      .cs40-meter{height:10px;border-radius:5px;background:var(--surface);overflow:hidden}
      .cs40-meter-fill{height:100%;background:#14b8a6}
      .cs40-tree{list-style:none;margin:0;padding:0;max-height:200px;overflow:auto;font-family:ui-monospace,monospace;font-size:12px}
      .cs40-node{padding:2px 4px;border-left:2px solid transparent}
      .cs40-node--active{background:#dbeafe;border-left-color:#0ea5e9;font-weight:700;color:#0f172a;}
      .cs40-result{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .cs40-result--new{border:2px solid #22c55e}
      .cs40-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
