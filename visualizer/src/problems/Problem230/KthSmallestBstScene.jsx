// Unique scene for Problem 230: the BST laid out with in-order rank across the
// page, so the sorted order reads left to right while the walk moves through it.
const NODE_R = 20
const X_STEP = 46
const Y_STEP = 64
const PAD = 28

export default function KthSmallestBstScene({ run, step }) {
  const nodes = run.tree.nodes
  const byId = new Map(nodes.map(node => [node.id, node]))
  const maxX = Math.max(0, ...nodes.map(node => node.x))
  const maxY = Math.max(0, ...nodes.map(node => node.y))
  const width = PAD * 2 + maxX * X_STEP
  const height = PAD * 2 + maxY * Y_STEP
  const pos = node => ({ x: PAD + node.x * X_STEP, y: PAD + node.y * Y_STEP })
  const order = new Map(step.visited.map((id, index) => [id, index + 1]))
  const edges = nodes.flatMap(node => [node.left, node.right]
    .filter(childId => childId !== null && childId !== undefined)
    .map(childId => ({ from: node, to: byId.get(childId) })))

  return <div className="bst-scene">
    <section aria-label="Binary search tree">
      <h4>Binary search tree (left to right = sorted order)</h4>
      <div className="bst-canvas" style={{ width, height }}>
        <svg width={width} height={height} className="bst-edges" aria-hidden="true">
          {edges.map(({ from, to }) => {
            const a = pos(from)
            const b = pos(to)
            return <line key={`${from.id}-${to.id}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
          })}
        </svg>
        {nodes.map(node => {
          const p = pos(node)
          const isActive = step.activeId === node.id
          const isAnswer = step.answer === node.id
          const visitIndex = order.get(node.id)
          const cls = ['bst-node', isActive && 'bst-node--active', isAnswer && 'bst-node--answer',
            !isAnswer && visitIndex && 'bst-node--visited'].filter(Boolean).join(' ')
          return <div key={node.id} className={cls} style={{ left: p.x - NODE_R, top: p.y - NODE_R, width: NODE_R * 2, height: NODE_R * 2 }}
            aria-label={`node ${node.val}${visitIndex ? `, visit ${visitIndex}` : ''}`}>
            {node.val}
            {visitIndex && <span className="bst-badge">{visitIndex}</span>}
          </div>
        })}
      </div>
    </section>
    <section aria-label="Counter">
      <h4>State</h4>
      <div className="bst-metrics">
        <span>k <strong>{step.k}</strong></span>
        <span>count <strong>{step.count}</strong></span>
        <span>answer <strong>{step.answer === null ? '—' : byId.get(step.answer).val}</strong></span>
      </div>
    </section>
    <section aria-label="Values visited in order">
      <h4>Visited in order</h4>
      <div className="bst-order">
        {step.visited.length === 0 ? <span className="bst-empty">none yet</span>
          : step.visited.map((id, index) => <span key={id} className={index + 1 === step.k ? 'bst-chip bst-chip--kth' : 'bst-chip'}>
            {index + 1}: {byId.get(id).val}
          </span>)}
      </div>
    </section>
    <style>{`
      .bst-scene{display:flex;flex-direction:column;gap:12px}
      .bst-scene h4{margin:0 0 6px;font-size:12px}
      .bst-canvas{position:relative;max-width:100%;overflow:auto}
      .bst-edges{position:absolute;left:0;top:0;pointer-events:none}
      .bst-edges line{stroke:var(--code-line,#94a3b8);stroke-width:1.5}
      .bst-node{position:absolute;display:flex;align-items:center;justify-content:center;border-radius:50%;border:2px solid var(--border,#cbd5e1);background:var(--surface,#fff);font-size:12px;font-weight:700;box-sizing:border-box}
      .bst-node--visited{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .bst-node--active{background:#fbbf24;border-color:#b45309;transform:scale(1.15);color:#0f172a;}
      .bst-node--answer{background:#86efac;border-color:#15803d;color:#0f172a;}
      .bst-badge{position:absolute;top:-8px;right:-8px;min-width:16px;height:16px;border-radius:8px;background:#1e40af;color:#fff;font-size:10px;line-height:16px;text-align:center}
      .bst-metrics{display:flex;gap:14px;font-size:12px}
      .bst-metrics strong{font-size:14px}
      .bst-order{display:flex;flex-wrap:wrap;gap:6px}
      .bst-chip{padding:2px 8px;border-radius:4px;background:#f3f4f6;font-size:12px;color:#0f172a;}
      .bst-chip--kth{background:#86efac;font-weight:700;color:#0f172a;}
      .bst-empty{color:var(--text-muted,#64748b);font-size:12px}
    `}</style>
  </div>
}
