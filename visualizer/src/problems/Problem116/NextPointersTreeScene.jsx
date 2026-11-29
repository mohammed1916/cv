// Unique scene for Problem 116: the tree drawn level by level, with each node's next pointer as an arrow label.
export default function NextPointersTreeScene({ run, step }) {
  const levels = []
  for (let start = 0, size = 1; start < run.input.length; start += size, size *= 2) {
    levels.push(Array.from({ length: Math.min(size, run.input.length - start) }, (_, k) => start + k))
  }
  const current = step.node
  const changed = step.changed
  return <div className="np-scene">
    <p className="np-msg">{step.values.length === 0 ? 'No nodes to link.' : step.leftmost === null || step.leftmost === undefined ? 'All levels are linked.' : `Level walk starts at node ${step.values[step.leftmost]}.`}</p>
    {levels.length === 0 ? <span className="np-empty">empty tree</span> : levels.map((ids, depth) => <div className="np-level" key={depth}>
      <span className="np-depth">level {depth}</span>
      <div className="np-row">
        {ids.map(id => {
          const next = step.nxt[id]
          const classes = ['np-node',
            id === step.leftmost ? 'np-node--leftmost' : '',
            id === current ? 'np-node--current' : '',
            changed === id ? 'np-node--changed' : '']
          return <div key={id} className={classes.join(' ').trim()}>
            <strong>{step.values[id]}</strong>
            <small>next: {next === -1 ? 'null' : step.values[next]}</small>
          </div>
        })}
      </div>
    </div>)}
    <style>{`
      .np-scene{display:flex;flex-direction:column;gap:10px}
      .np-msg{margin:0;font-size:13px}
      .np-empty{color:var(--text-muted);font-size:12px}
      .np-level{display:flex;flex-direction:column;gap:4px}
      .np-depth{font-size:11px;color:var(--text-muted)}
      .np-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
      .np-node{display:flex;flex-direction:column;align-items:center;min-width:66px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .np-node strong{font-size:14px}
      .np-node small{font-size:10px;color:var(--text-muted)}
      .np-node--leftmost{border:1px dashed #8b5cf6}
      .np-node--current{background:#fde68a;border-color:#d97706;color:#0f172a;}
      .np-node--changed{box-shadow:0 0 0 2px #22c55e}
    `}</style>
  </div>
}
