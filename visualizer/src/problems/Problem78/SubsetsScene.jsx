// Unique scene for Problem 78: the include/skip search as a growing tree. Each node is one
// subset (its path from the root); the active node is outlined and labelled in text.
// Reads only the frame it is given.
export default function SubsetsScene({ run, step }) {
  const nodes = step.nodes
  const children = new Map()
  nodes.forEach(node => {
    const list = children.get(node.parent) ?? []
    list.push(node)
    children.set(node.parent, list)
  })

  const render = (parentId, depth) => (children.get(parentId) ?? []).map(node => {
    const label = node.subset.length === 0 ? '{ }' : `{ ${node.subset.join(', ')} }`
    const classes = ['sub78-node']
    if (node.id === step.activeNode) classes.push('sub78-node--active')
    return <li key={node.id} className="sub78-item">
      <span className={classes.join(' ')} aria-current={node.id === step.activeNode ? 'step' : undefined}>
        {label}
      </span>
      {node.id === step.activeNode ? <span className="sub78-here"> (current)</span> : null}
      {children.get(node.id) ? <ul className="sub78-tree">{render(node.id, depth + 1)}</ul> : null}
    </li>
  })

  return <div className="sub78-scene">
    <section aria-label="Search tree">
      <h4>Search tree: include or skip each value</h4>
      {nodes.length === 0 ? <p className="sub78-empty">The root appears when the search starts.</p>
        : <ul className="sub78-tree sub78-tree--root">{render(null, 0)}</ul>}
      <p className="sub78-legend">Each node is one subset, recorded when first reached. Children add a later value.</p>
    </section>

    <section aria-label="Current path">
      <h4>Current path</h4>
      <div className="sub78-path">
        {step.path.length === 0 ? <span className="sub78-empty">empty</span>
          : step.path.map((value, index) => <span key={`${index}-${value}`} className="sub78-chip">{value}</span>)}
      </div>
    </section>

    <section aria-label="Recorded subsets">
      <h4>Recorded subsets ({step.res.length} of {run.result.length})</h4>
      <div className="sub78-results">
        {step.res.map((subset, index) => <span key={index} className="sub78-result">[{subset.join(', ')}]</span>)}
      </div>
    </section>

    <style>{`
      .sub78-scene{display:flex;flex-direction:column;gap:12px}
      .sub78-scene h4{margin:0 0 6px;font-size:12px}
      .sub78-tree{list-style:none;margin:0;padding:0 0 0 18px;border-left:1px dashed var(--border)}
      .sub78-tree--root{padding-left:0;border-left:none}
      .sub78-item{margin:4px 0;position:relative}
      .sub78-node{display:inline-block;padding:3px 8px;border-radius:6px;border:1px solid var(--border);font-family:monospace;font-size:12px;background:#f9fafb;color:#111827}
      .sub78-node--active{background:#fde68a;border:2px solid #b45309;font-weight:700;color:#0f172a;}
      .sub78-here{font-size:11px;color:#b45309;font-weight:700}
      .sub78-path,.sub78-results{display:flex;gap:6px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .sub78-chip{padding:6px 10px;border:1px solid #1d4ed8;border-radius:4px;background:#dbeafe;color:#1e3a8a;font-weight:700}
      .sub78-result{padding:5px 9px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700;font-size:12px}
      .sub78-legend,.sub78-empty{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
