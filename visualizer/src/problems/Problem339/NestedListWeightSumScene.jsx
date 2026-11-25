import { buildNodes } from './algorithm'

// Unique scene for Problem 339: the nested list drawn as bracketed groups with depth labels, the element
// being visited, and each integer's contribution as the walk reaches it. It reads only the frame it is given.
function renderNode(node, step) {
  const contribution = step.contributions[node.id]
  const current = step.nodeId === node.id
  if (node.type === 'int') {
    const cls = `nl-int${current ? ' nl-int--current' : ''}${contribution ? ' nl-int--done' : ''}`
    return <div key={node.id} className={cls}>
      <span className="nl-int-value">{node.value}</span>
      <span className="nl-depth">depth {node.depth}</span>
      {contribution && <span className="nl-contrib">{contribution.value} × {contribution.depth} = {contribution.contribution}</span>}
    </div>
  }
  return <div key={node.id} className={`nl-list${current ? ' nl-list--current' : ''}`}>
    <div className="nl-bracket">[ <span className="nl-depth">list at depth {node.depth}</span></div>
    <div className="nl-children">{node.children.map(child => renderNode(child, step))}</div>
    <div className="nl-bracket">]</div>
  </div>
}

export default function NestedListWeightSumScene({ run, step }) {
  const nodes = buildNodes(run.input)
  return <div className="nl-scene">
    <div className="nl-stats" aria-label="Current step">
      <div><span>Current depth</span><b>{step.depth ?? '—'}</b></div>
      <div><span>Contribution</span><b>{step.contribution != null ? `${step.value} × ${step.depth} = ${step.contribution}` : '—'}</b></div>
      <div className="nl-total"><span>Running total</span><b>{step.total}</b></div>
    </div>
    <div className="nl-tree">
      {nodes.length === 0 ? <span className="nl-empty">The list is empty, so the sum is 0.</span> : nodes.map(node => renderNode(node, step))}
    </div>
    <style>{`
      .nl-scene{display:flex;flex-direction:column;gap:12px}
      .nl-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      .nl-stats div{padding:8px;border:1px solid var(--border);border-radius:6px;display:flex;flex-direction:column;gap:2px;font-size:12px}
      .nl-stats span{color:var(--text-muted);font-size:11px}
      .nl-stats b{font-size:14px}
      .nl-total b{color:#0b7db0}
      .nl-tree{display:flex;flex-direction:column;gap:6px;font-size:12px}
      .nl-list{border:1px dashed rgba(148,163,184,.5);border-radius:6px;padding:6px 8px}
      .nl-list--current{border-color:#f59e0b;background:rgba(245,158,11,.08)}
      .nl-children{display:flex;flex-direction:column;gap:6px;padding:6px 0 6px 12px}
      .nl-bracket{font-family:monospace;color:var(--text-muted)}
      .nl-int{display:flex;gap:10px;align-items:center;padding:6px 8px;border:1px solid rgba(148,163,184,.35);border-radius:6px;background:rgba(148,163,184,.08)}
      .nl-int--current{border-color:#f59e0b;background:rgba(245,158,11,.18)}
      .nl-int--done{border-color:#22c55e;background:rgba(34,197,94,.15)}
      .nl-int-value{font-weight:700;font-family:monospace;font-size:14px}
      .nl-depth{color:var(--text-muted);font-size:11px}
      .nl-contrib{color:#15803d;font-weight:700;font-size:11px;margin-left:auto}
      .nl-empty{color:var(--text-muted)}
    `}</style>
  </div>
}
