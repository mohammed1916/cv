// Unique scene for Problem 430: the main line drawn left to right, each child list hanging
// under its parent node, and the saved next pointer and flattened child marked.
// It reads only the frame it is given.

export default function MultilevelListScene({ step }) {
  const byId = new Map(step.nodes.map(node => [node.id, node]))
  const headId = step.order[0] ?? null

  function renderChain(startId, depth) {
    if (startId === null || startId === undefined) return null
    const items = []
    let cur = startId
    const seen = new Set()
    while (cur !== null && !seen.has(cur)) {
      seen.add(cur)
      const node = byId.get(cur)
      const labels = []
      if (cur === step.cur) labels.push('current')
      if (cur === step.saved) labels.push('saved next')
      if (step.flat !== null && cur === step.flat) labels.push('flattened child head')
      items.push(<div key={cur} className="ml-item">
        <span className={['ml-node', cur === step.cur ? 'ml-node--current' : '', cur === step.saved ? 'ml-node--saved' : '', step.flat === cur ? 'ml-node--flat' : ''].join(' ')}>
          {node.val}
        </span>
        {labels.length > 0 && <small className="ml-label">{labels.join(', ')}</small>}
        {node.child !== null && <div className="ml-child">
          <small>child list</small>
          {renderChain(node.child, depth + 1)}
        </div>}
      </div>)
      cur = node.next
    }
    return <div className="ml-line" style={{ marginLeft: depth ? 12 : 0 }}>{items}</div>
  }

  return <div className="ml-scene">
    <section aria-label="Multilevel list">
      <h4>Multilevel list (depth {step.depth})</h4>
      {headId === null ? <span className="ml-empty">empty list</span> : renderChain(headId, 0)}
    </section>
    <section aria-label="Flat order so far">
      <h4>Order from the head now</h4>
      <div className="ml-order">
        {step.order.length === 0 ? <span className="ml-empty">empty</span>
          : step.order.map(id => <span key={id} className="ml-order-item">{byId.get(id).val}</span>)}
      </div>
    </section>
    <style>{`
      .ml-scene{display:flex;flex-direction:column;gap:12px}
      .ml-scene h4{margin:0 0 6px;font-size:12px}
      .ml-line{display:flex;flex-wrap:wrap;align-items:flex-start;gap:6px}
      .ml-item{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:2px 0}
      .ml-node{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:34px;padding:0 6px;border-radius:6px;border:1px solid #cbd5e1;background:var(--surface2);font-weight:700;font-size:13px}
      .ml-node--current{background:#dbeafe;border-color:#2563eb;color:#0f172a;}
      .ml-node--saved{background:#fef3c7;border-color:#d97706;color:#0f172a;}
      .ml-node--flat{background:#dcfce7;border-color:#16a34a;color:#0f172a;}
      .ml-label{font-size:10px;color:var(--text-muted)}
      .ml-child{margin-top:4px;padding:6px;border-left:2px dashed #94a3b8;font-size:11px;color:var(--text-muted)}
      .ml-order{display:flex;flex-wrap:wrap;gap:6px;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .ml-order-item{padding:3px 8px;border:1px solid #94a3b8;border-radius:4px;font-family:monospace;font-size:12px}
      .ml-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
