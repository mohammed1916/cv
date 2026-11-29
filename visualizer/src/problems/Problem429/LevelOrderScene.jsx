// Unique scene for Problem 429: the tree drawn as depth rows. Queued nodes are
// outlined, the level being collected is filled, and recorded levels are listed.
// It reads only the frame it is given.

// Assign the same ids the trace uses: nodes are numbered in the order they are queued.
function levelsOf(tree) {
  if (!tree) return []
  const rows = []
  let id = 0
  let layer = [{ id: id++, val: tree.val, node: tree }]
  while (layer.length) {
    rows.push(layer)
    const next = []
    for (const entry of layer) {
      for (const child of entry.node.children) next.push({ id: id++, val: child.val, node: child })
    }
    layer = next
  }
  return rows
}

export default function LevelOrderScene({ run, step }) {
  const rows = levelsOf(run.input)
  const queued = new Set((step.queue ?? []).map(entry => entry.id))
  const levelIds = new Set(step.levelIds ?? [])
  const recorded = step.result ?? []

  return <div className="lo-scene">
    <section aria-label="Tree by depth">
      <h4>Tree by depth</h4>
      {rows.length === 0 ? <span className="lo-empty">empty tree: no depths</span> : rows.map((row, depth) => (
        <div key={depth} className="lo-row">
          <span className="lo-depth">depth {depth}</span>
          <div className="lo-nodes">
            {row.map(entry => {
              const cls = ['lo-node',
                levelIds.has(entry.id) ? 'lo-node--level' : '',
                queued.has(entry.id) ? 'lo-node--queued' : '',
                step.current === entry.id ? 'lo-node--current' : ''].join(' ')
              return <span key={entry.id} className={cls}>{entry.val}</span>
            })}
          </div>
        </div>
      ))}
    </section>
    <section aria-label="Queue">
      <h4>Queue (front on the left)</h4>
      <div className="lo-queue">
        {(step.queue ?? []).length === 0 ? <span className="lo-empty">empty</span>
          : step.queue.map(entry => <span key={entry.id} className="lo-queued">{entry.val}</span>)}
      </div>
    </section>
    <section aria-label="Result levels">
      <h4>Result ({recorded.length} level{recorded.length === 1 ? '' : 's'} of {run.result.length})</h4>
      <div className="lo-result">
        {recorded.length === 0 ? <span className="lo-empty">no levels recorded yet</span>
          : recorded.map((level, index) => <span key={index} className="lo-level">[{level.join(', ')}]</span>)}
      </div>
    </section>
    <style>{`
      .lo-scene{display:flex;flex-direction:column;gap:12px}
      .lo-scene h4{margin:0 0 6px;font-size:12px}
      .lo-row{display:flex;align-items:center;gap:8px;margin-bottom:6px}
      .lo-depth{width:64px;font-size:11px;color:var(--text-muted)}
      .lo-nodes{display:flex;flex-wrap:wrap;gap:8px}
      .lo-node{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:34px;padding:0 6px;border-radius:999px;border:1px solid #bbf7d0;background:#f0fdf4;color:#14532d;font-weight:700;font-size:13px}
      .lo-node--queued{border:2px solid #86efac;background:#dcfce7;color:#0f172a;}
      .lo-node--level{background:#16a34a;color:#fff;border-color:#15803d}
      .lo-node--current{box-shadow:0 0 0 3px #facc15}
      .lo-queue,.lo-result{display:flex;flex-wrap:wrap;gap:6px;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .lo-queued{padding:3px 8px;border:1px solid #86efac;border-radius:4px;background:#dcfce7;color:#14532d;font-weight:600;font-size:12px}
      .lo-level{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-family:monospace;font-size:12px}
      .lo-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
