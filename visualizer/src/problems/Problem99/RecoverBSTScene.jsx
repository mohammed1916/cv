// Unique visual for Problem 99: the tree with the in-order walk, the stack, and the two marked values.
// Values come from the frame's snapshot, so the swap is visible only after its frame.
// It reads only the frame and the run's static layout, so seeking backward needs no history.
const W = 520
const H = 240
const R = 20

export default function RecoverBSTScene({ run, step }) {
  const nodes = run.nodes
  const byId = new Map(nodes.map(node => [node.id, node]))
  const stepX = W / (nodes.length + 1)
  const pos = node => ({ x: node.x * stepX, y: node.y * 64 + 32 })
  const edges = nodes.flatMap(node => [node.left, node.right].filter(id => id !== null).map(id => ({ from: node, to: byId.get(id) })))
  const visited = new Set(step.visitedIds)
  const stack = new Set(step.stackIds)
  const role = id => {
    if (id === step.firstId) return 'first'
    if (id === step.secondId) return 'second'
    if (id === step.prevId) return 'prev'
    if (id === step.currentId) return 'current'
    return null
  }
  const roleLabel = { first: 'first', second: 'second', prev: 'previous', current: 'current' }
  const inorderValues = step.visitedIds.map(id => step.vals[id])

  return <div className="rbst-scene">
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Binary tree with values under inspection" className="rbst-svg">
      {edges.map(({ from, to }) => {
        const a = pos(from)
        const b = pos(to)
        return <line key={`${from.id}-${to.id}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--border)" strokeWidth="2" />
      })}
      {nodes.map(node => {
        const p = pos(node)
        const r = role(node.id)
        const fill = r === 'first' ? '#ffedd5' : r === 'second' ? '#fee2e2' : r === 'prev' ? '#ede9fe' : r === 'current' ? '#dbeafe' : visited.has(node.id) ? '#dcfce7' : 'var(--surface)'
        const stroke = r === 'first' ? '#ea580c' : r === 'second' ? '#dc2626' : r === 'prev' ? '#7c3aed' : r === 'current' ? '#2563eb' : stack.has(node.id) ? '#0d9488' : 'var(--border)'
        return <g key={node.id} transform={`translate(${p.x},${p.y})`}>
          <circle r={R} fill={fill} stroke={stroke} strokeWidth={r ? 4 : 2} />
          <text textAnchor="middle" dy="5" fontSize="13" fontWeight="700" fill="var(--text)">{step.vals[node.id]}</text>
          {r && <text textAnchor="middle" y={R + 13} fontSize="10" fill="var(--text-muted)">{roleLabel[r]}</text>}
        </g>
      })}
    </svg>
    <div className="rbst-row">
      <span className="rbst-label">Stack (top last):</span>
      {step.stackIds.length === 0 ? <span className="rbst-empty">empty</span>
        : step.stackIds.map((id, index) => <span key={`${index}-${id}`} className="rbst-chip rbst-chip--stack">{step.vals[id]}</span>)}
    </div>
    <div className="rbst-row">
      <span className="rbst-label">In-order so far:</span>
      {inorderValues.length === 0 ? <span className="rbst-empty">none yet</span>
        : inorderValues.map((value, index) => <span key={index} className="rbst-chip rbst-chip--visited">{value}</span>)}
    </div>
    <p className="rbst-sub">first = {step.firstId === null ? 'none' : step.vals[step.firstId]}, second = {step.secondId === null ? 'none' : step.vals[step.secondId]}{step.swapped ? ' (values swapped)' : ''}</p>
    <style>{`
      .rbst-scene{display:flex;flex-direction:column;gap:10px}
      .rbst-svg{width:100%;height:auto;max-height:260px}
      .rbst-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:12px}
      .rbst-label{color:var(--text-muted);font-weight:600}
      .rbst-empty,.rbst-sub{color:var(--text-muted);font-size:12px;margin:0}
      .rbst-chip{padding:3px 8px;border-radius:6px;font-family:monospace;font-weight:700;border:1px solid var(--border)}
      .rbst-chip--stack{background:#ccfbf1;border-color:#0d9488;color:#0f172a;}
      .rbst-chip--visited{background:#dcfce7;border-color:#86efac;color:#0f172a;}
    `}</style>
  </div>
}
